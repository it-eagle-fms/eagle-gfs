import { useEffect, useState } from 'react';

export type ScreenTier = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface DeviceCapabilities {
  canHover: boolean;
  isCoarsePointer: boolean;
  prefersReducedMotion: boolean;
  prefersHighContrast: boolean;
  screenTier: ScreenTier;
}

function resolveScreenTier(width: number): ScreenTier {
  if (width < 480) return 'xs';
  if (width < 640) return 'sm';
  if (width < 768) return 'md';
  if (width < 1024) return 'lg';
  if (width < 1280) return 'xl';
  return '2xl';
}

function readCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return {
      canHover: true,
      isCoarsePointer: false,
      prefersReducedMotion: false,
      prefersHighContrast: false,
      screenTier: 'xl',
    };
  }

  return {
    canHover: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    isCoarsePointer: window.matchMedia('(pointer: coarse)').matches,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    prefersHighContrast: window.matchMedia('(prefers-contrast: more)').matches,
    screenTier: resolveScreenTier(window.innerWidth),
  };
}

/**
 * Tracks system input modality (mouse hover vs touch screen), OS motion/contrast
 * preferences, and viewport breakpoint tier so components adapt across all devices.
 */
export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(readCapabilities);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqCoarse = window.matchMedia('(pointer: coarse)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqContrast = window.matchMedia('(prefers-contrast: more)');

    const sync = () => {
      const next = readCapabilities();
      setCaps(next);
      const root = document.documentElement;
      root.dataset.pointer = next.isCoarsePointer ? 'coarse' : 'fine';
      root.dataset.screen = next.screenTier;
    };

    sync();

    mqHover.addEventListener('change', sync);
    mqCoarse.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    mqContrast.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });

    return () => {
      mqHover.removeEventListener('change', sync);
      mqCoarse.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
      mqContrast.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return caps;
}

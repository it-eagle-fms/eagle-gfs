import { type PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  SERVICE_GALLERY_MAP,
  type ServicePhotoSlide,
} from '@/constants/serviceMedia';
import { getServiceTheme } from '@/constants/serviceThemes';
import { cn } from '@/utils/cn';

export type TouchAnimMode = 'flip' | 'orbit' | 'zoom';

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

const TOUCH_MODE_CYCLE: TouchAnimMode[] = ['flip', 'orbit', 'zoom'];

/**
 * Resolves the active high-resolution Indian technician action slides for a service heading,
 * prepending any custom admin override photo while ensuring every frame shows sharp live work.
 */
function useServiceGallery(
  serviceId: string,
  primaryOverride?: string | null,
  fallbackAlt?: string,
): ServicePhotoSlide[] {
  return useMemo(() => {
    const baseSlides = SERVICE_GALLERY_MAP[serviceId] ?? [];
    if (!primaryOverride) return baseSlides;

    const alreadyIncluded = baseSlides.some((s) => s.src === primaryOverride);
    if (alreadyIncluded) return baseSlides;

    const overrideSlide: ServicePhotoSlide = {
      src: primaryOverride,
      caption: baseSlides[0]?.caption ?? 'Eagle GFS Verified Service',
      alt:
        fallbackAlt ||
        baseSlides[0]?.alt ||
        'Eagle GFS Indian technical specialist at work',
    };
    return [overrideSlide, ...baseSlides];
  }, [serviceId, primaryOverride, fallbackAlt]);
}

interface ServiceRunningPhotoStageProps {
  serviceId: string;
  serviceTitle: string;
  primaryOverride?: string | null;
  fallbackAlt?: string;
  intervalMs?: number;
  staggerMs?: number;
  showCaption?: boolean;
  priority?: boolean;
  touchMode?: TouchAnimMode;
  onTouchModeChange?: (mode: TouchAnimMode) => void;
  className?: string;
}

/**
 * Clean full-bleed auto-running multi-photo stage showcasing Indian technicians
 * with zero overlay pills on the photograph, powered by 3 interactive touch animations:
 * 1) Radial touch ripple + spring depth recoil at tap coordinates,
 * 2) Touch swipe/drag 3D slide flip gesture, and
 * 3) Touch-cycled 3D transition FX (Flip -> Orbit -> Zoom) with specular light sweep.
 */
export function ServiceRunningPhotoStage({
  serviceId,
  serviceTitle,
  primaryOverride,
  fallbackAlt,
  intervalMs = 1200,
  staggerMs = 0,
  showCaption: _showCaption = false,
  priority = false,
  touchMode: controlledMode,
  onTouchModeChange,
  className,
}: ServiceRunningPhotoStageProps) {
  void _showCaption;
  const prefersReduced = Boolean(useReducedMotion());
  const slides = useServiceGallery(serviceId, primaryOverride, fallbackAlt);
  const theme = useMemo(() => getServiceTheme(serviceId), [serviceId]);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [manualTick, setManualTick] = useState(0);
  const [internalMode, setInternalMode] = useState<TouchAnimMode>('flip');
  const [touchPulse, setTouchPulse] = useState(0);
  const [ripples, setRipples] = useState<TouchRipple[]>([]);

  const touchMode = controlledMode ?? internalMode;

  useEffect(() => {
    setActiveIndex(0);
    setSlideDirection(1);
    setRipples([]);
  }, [serviceId]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused || !isInView || slides.length <= 1) return undefined;

    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        if (document.hidden) return;
        setSlideDirection(1);
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }, intervalMs);
    }, staggerMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [prefersReduced, isPaused, isInView, slides.length, intervalMs, staggerMs, manualTick]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const currentSlide = slides[safeIndex];
  if (!currentSlide) return null;

  const goToIndex = (nextIdx: number, direction?: 1 | -1) => {
    const normalized = ((nextIdx % slides.length) + slides.length) % slides.length;
    setSlideDirection(direction ?? (nextIdx >= safeIndex ? 1 : -1));
    setActiveIndex(normalized);
    setManualTick((prev) => prev + 1);
  };

  const cycleTouchMode = () => {
    const nextIdx = (TOUCH_MODE_CYCLE.indexOf(touchMode) + 1) % TOUCH_MODE_CYCLE.length;
    const nextMode = TOUCH_MODE_CYCLE[nextIdx];
    setInternalMode(nextMode);
    onTouchModeChange?.(nextMode);
  };

  const spawnRipple = (clientX: number, clientY: number) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setRipples((prev) => [
      ...prev.slice(-2),
      {
        id,
        x: clientX - rect.left,
        y: clientY - rect.top,
      },
    ]);
    setTouchPulse((prev) => prev + 1);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 680);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    spawnRipple(event.clientX, event.clientY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = Math.abs(event.clientY - start.y);
    cycleTouchMode();

    if (slides.length > 1) {
      if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > deltaY) {
        goToIndex(safeIndex + (deltaX < 0 ? 1 : -1), deltaX < 0 ? 1 : -1);
      } else if (Math.abs(deltaX) < 12 && deltaY < 12) {
        goToIndex(safeIndex + 1, 1);
      }
    }
  };

  const imageInitial = prefersReduced
    ? { opacity: 1 }
    : touchMode === 'flip'
      ? { opacity: 0, rotateY: slideDirection * 18, scale: 1.05 }
      : touchMode === 'orbit'
        ? { opacity: 0, rotate: slideDirection * -2.2, scale: 1.08 }
        : { opacity: 0, scale: 1.12 };

  const imageAnimate = prefersReduced
    ? { opacity: 1, scale: 1 }
    : touchMode === 'flip'
      ? { opacity: 1, rotateY: 0, scale: [1.01, 1.05, 1.02] }
      : touchMode === 'orbit'
        ? { opacity: 1, rotate: 0, scale: [1.02, 1.06, 1.02] }
        : { opacity: 1, scale: [1.03, 1.09, 1.04] };

  const imageExit = prefersReduced
    ? { opacity: 0 }
    : touchMode === 'flip'
      ? { opacity: 0, rotateY: slideDirection * -14, scale: 0.98 }
      : touchMode === 'orbit'
        ? { opacity: 0, rotate: slideDirection * 2.2, scale: 0.97 }
        : { opacity: 0, scale: 0.96 };

  return (
    <div
      ref={stageRef}
      data-touch-mode={touchMode}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ perspective: 1000 }}
      className={cn(
        'relative h-full w-full touch-pan-y select-none overflow-hidden',
        className,
      )}
    >
      <motion.div
        key={`touch-recoil-${touchPulse}`}
        initial={prefersReduced ? false : { scale: touchPulse > 0 ? 0.982 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="relative h-full w-full"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={`${serviceId}-${currentSlide.src}-${safeIndex}-${touchMode}`}
            src={currentSlide.src}
            alt={currentSlide.alt || `${serviceTitle} — ${currentSlide.caption}`}
            width={960}
            height={720}
            fetchPriority={priority && safeIndex === 0 ? 'high' : 'auto'}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            initial={imageInitial}
            animate={imageAnimate}
            exit={imageExit}
            transition={{
              opacity: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              rotateY: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
          />
        </AnimatePresence>
      </motion.div>

      {/* Touch Animation 1: Trade-Tinted Expanding Touch Ripple */}
      {!prefersReduced &&
        ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            initial={{ scale: 0.12, opacity: 0.78 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: ripple.x - 56,
              top: ripple.y - 56,
              borderColor: theme.accentHex,
              background: `radial-gradient(circle, ${theme.accentSoft} 0%, transparent 70%)`,
            }}
            className="pointer-events-none absolute z-20 h-28 w-28 rounded-full border-2"
          />
        ))}

      {/* Touch Animation 3 Sheen: Luminous Specular Sweep on Touch / Tap */}
      {!prefersReduced && touchPulse > 0 && (
        <motion.div
          key={`sweep-${touchPulse}`}
          aria-hidden="true"
          initial={{ x: '-115%', opacity: 0.45 }}
          animate={{ x: '135%', opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: `linear-gradient(105deg, transparent 25%, ${theme.accentSoft} 50%, transparent 75%)`,
          }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2/3"
        />
      )}
    </div>
  );
}

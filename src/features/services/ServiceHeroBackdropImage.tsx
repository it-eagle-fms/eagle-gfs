import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SERVICE_GALLERY_MAP, SERVICE_PHOTO_MAP } from '@/constants/serviceMedia';
import { type ServiceThemeConfig } from '@/constants/serviceThemes';

interface ServiceHeroBackdropImageProps {
  serviceId: string;
  primaryPhoto?: string | null;
  theme: ServiceThemeConfig;
}

/**
 * Slightly visible, blended background photography layer tailored to each service trade.
 * Uses complementary action shots of the active service behind a dual-mode readability veil
 * and trade-tinted radial glow so foreground text stays sharp in both light and dark modes.
 */
export function ServiceHeroBackdropImage({
  serviceId,
  primaryPhoto,
  theme,
}: ServiceHeroBackdropImageProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [slideIndex, setSlideIndex] = useState(0);

  const backdropPhotos = useMemo(() => {
    const gallery = SERVICE_GALLERY_MAP[serviceId] ?? [];
    const ordered =
      gallery.length > 1 ? [...gallery.slice(1), gallery[0]] : gallery;
    const sources = ordered.map((item) => item.src);
    if (primaryPhoto && !sources.includes(primaryPhoto)) {
      sources.unshift(primaryPhoto);
    }
    const fallback = SERVICE_PHOTO_MAP[serviceId];
    if (sources.length === 0 && fallback) {
      sources.push(fallback);
    }
    return sources;
  }, [serviceId, primaryPhoto]);

  useEffect(() => {
    setSlideIndex(0);
  }, [serviceId]);

  useEffect(() => {
    if (prefersReduced || backdropPhotos.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % backdropPhotos.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, backdropPhotos.length]);

  const activeSrc = backdropPhotos[slideIndex % backdropPhotos.length];

  return (
    <div
      aria-hidden="true"
      data-service-bg={serviceId}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {activeSrc && (
        <AnimatePresence mode="sync">
          <motion.img
            key={`${serviceId}-${activeSrc}-${slideIndex}`}
            src={activeSrc}
            alt=""
            width={1280}
            height={720}
            decoding="async"
            initial={prefersReduced ? { opacity: 0.24 } : { opacity: 0, scale: 1.06 }}
            animate={
              prefersReduced
                ? { opacity: 0.24, scale: 1 }
                : { opacity: 1, scale: [1.02, 1.07, 1.03] }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover object-[68%_28%] opacity-[0.22] saturate-[0.82] contrast-[1.06] will-change-transform dark:opacity-[0.24] dark:saturate-[0.9]"
          />
        </AnimatePresence>
      )}

      {/* Subtle Trade Architectural Grid Texture */}
      <div
        style={{
          backgroundImage: theme.patternStyle,
          backgroundSize: '26px 26px',
        }}
        className="absolute inset-0 opacity-45 dark:opacity-35"
      />

      {/* Left-to-Right Website Blend Veil (Sharp Contrast Under Text, Soft Photo Reveal Across Right) */}
      <div className="absolute inset-0 bg-[linear-gradient(96deg,rgba(255,255,255,0.93)_0%,rgba(255,255,255,0.82)_44%,rgba(255,255,255,0.52)_100%)] dark:bg-[linear-gradient(96deg,rgba(13,22,39,0.95)_0%,rgba(13,22,39,0.84)_46%,rgba(13,22,39,0.55)_100%)]" />

      {/* Top & Bottom Edge Seamless Vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.62)_0%,transparent_24%,transparent_76%,rgba(255,255,255,0.78)_100%)] dark:bg-[linear-gradient(180deg,rgba(13,22,39,0.68)_0%,transparent_24%,transparent_76%,rgba(13,22,39,0.82)_100%)]" />

      {/* Service Accent Radial Atmospheric Tint */}
      <div
        style={{
          backgroundImage: `radial-gradient(circle at 78% 24%, ${theme.accentSoft}, transparent 58%)`,
        }}
        className="absolute inset-0"
      />

      {/* Trade Accent Bottom Seam Highlight */}
      <div
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.accentHex}88 50%, transparent 100%)`,
        }}
        className="absolute inset-x-0 bottom-0 h-[2px] opacity-65"
      />
    </div>
  );
}

import { type PointerEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  type Material3DDeckSlide,
  type MaterialStageTheme,
} from '@/constants/material3dDecks';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';

interface Material3DPhotoStageProps {
  categoryId: string;
  categoryTitle?: string;
  highlights?: readonly string[];
  photo: Material3DDeckSlide;
  theme: MaterialStageTheme;
}

/**
 * Spatial Architectural 3D Material Showroom:
 * Clean chamfered showcase pedestal combining stereographic Z-depth parallax,
 * orbiting category-themed aura ring, magnetic hover levitation, and sweeping
 * prismatic glass specular lighting — with zero clutter or overlays on the photo.
 */
export function Material3DPhotoStage({
  categoryId,
  photo,
  theme,
}: Material3DPhotoStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();
  const enableInteractiveTilt = !prefersReduced;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(28);

  const smoothTiltX = useSpring(tiltX, { stiffness: 175, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 175, damping: 20 });
  const smoothGlareX = useSpring(glareX, { stiffness: 210, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 210, damping: 24 });

  const backplateX = useTransform(smoothTiltY, [-14, 14], [18, -18]);
  const backplateY = useTransform(smoothTiltX, [-12, 12], [-14, 14]);

  const glareBg = useMotionTemplate`radial-gradient(340px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,250,235,0.34), transparent 65%)`;

  const updatePointerTilt = (event: PointerEvent<HTMLDivElement>) => {
    if (!enableInteractiveTilt || !containerRef.current) return;
    if (!canHover && event.pointerType === 'mouse') return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    tiltX.set((0.5 - py) * 14);
    tiltY.set((px - 0.5) * 16);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const resetPointerTilt = () => {
    setIsInteracting(false);
    tiltX.set(0);
    tiltY.set(0);
    glareX.set(50);
    glareY.set(28);
  };

  return (
    <div
      ref={containerRef}
      data-material-3d-stage={categoryId}
      onPointerEnter={() => setIsInteracting(true)}
      onPointerMove={updatePointerTilt}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      style={{ perspective: '1500px' }}
      className="relative mx-auto flex w-full max-w-[420px] touch-pan-y flex-col items-center justify-center px-2 py-2 sm:px-0"
    >
      {/* Dynamic Per-Material Volumetric Lighting Halo */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.accentHex}38, ${theme.secondaryHex}24 52%, transparent 74%)`,
        }}
        className="pointer-events-none absolute -inset-6 rounded-full blur-2xl transition-colors duration-500"
      />

      {/* Spatial Orbiting Holographic Energy Ring Behind Pedestal */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, ${theme.accentHex}66 75deg, transparent 150deg, #D4AF3766 245deg, transparent 360deg)`,
          }}
          className="pointer-events-none absolute inset-x-4 top-4 bottom-8 rounded-[34px] opacity-65 blur-[1px]"
        />
      )}

      {/* 3D Tilt & Magnetic Levitation Rig */}
      <motion.div
        animate={
          prefersReduced || isInteracting
            ? { y: 0, rotateZ: 0 }
            : {
                y: [0, -8, -2, -8, 0],
                rotateY: [-3.6, 3.6, -3.6],
                rotateX: [2, -2, 2],
              }
        }
        transition={
          prefersReduced || isInteracting
            ? { duration: 0.35 }
            : {
                duration: 6.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        style={
          enableInteractiveTilt
            ? {
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
                transformStyle: 'preserve-3d',
              }
            : { transformStyle: 'preserve-3d' }
        }
        className="relative w-full"
      >
        {/* Stereographic Extruded Architectural Backplate */}
        <motion.div
          aria-hidden="true"
          style={{
            x: enableInteractiveTilt ? backplateX : 0,
            y: enableInteractiveTilt ? backplateY : 0,
            transform: 'translateZ(-34px)',
            borderColor: `${theme.accentHex}70`,
            background: `linear-gradient(145deg, ${theme.accentHex}30 0%, #161F2E 48%, ${theme.secondaryHex}35 100%)`,
          }}
          className="pointer-events-none absolute -inset-2 rounded-[30px] border shadow-[0_32px_68px_-14px_rgba(11,18,30,0.58)]"
        />

        {/* Pure Edge-to-Edge 3D Architectural Glass Showroom */}
        <div
          style={{
            transform: 'translateZ(20px)',
            borderColor: `${theme.accentHex}88`,
          }}
          className="relative aspect-[4/5] max-h-[470px] w-full overflow-hidden rounded-[26px] border-2 bg-[#1D2430] shadow-[0_26px_58px_-12px_rgba(15,23,42,0.52)]"
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={720}
            height={830}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out"
          />

          {/* Prismatic Holographic Specular Sweep */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              animate={{
                x: ['-120%', '140%'],
                opacity: [0, 0.55, 0],
              }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: 'easeInOut',
              }}
              style={{
                background: `linear-gradient(112deg, transparent 20%, rgba(255,255,255,0.42) 45%, ${theme.accentHex}55 54%, transparent 78%)`,
              }}
              className="pointer-events-none absolute inset-y-0 -inset-x-12 -skew-x-12 mix-blend-screen"
            />
          )}

          {/* Cursor Specular Lens Flare */}
          {enableInteractiveTilt && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
            />
          )}
        </div>
      </motion.div>

      {/* Soft 3D Ground Reflection Shadow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced || isInteracting
            ? { scale: 1, opacity: 0.36 }
            : { scale: [1, 0.9, 1], opacity: [0.42, 0.28, 0.42] }
        }
        transition={
          prefersReduced || isInteracting
            ? { duration: 0.35 }
            : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{
          background: `radial-gradient(ellipse at center, ${theme.accentHex}44 0%, transparent 72%)`,
        }}
        className="mt-4 h-3.5 w-3/4 rounded-[100%] blur-xs"
      />
    </div>
  );
}

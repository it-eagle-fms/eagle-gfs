import { type PointerEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { type MaterialStageTheme } from '@/constants/material3dDecks';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

interface SuppliedItems3DShowcaseProps {
  categoryId: string;
  categoryTitle?: string;
  items: readonly string[];
  itemDescriptions?: readonly string[];
  theme: MaterialStageTheme;
  onRequestQuote?: () => void;
}

const AUTO_CYCLE_MS = 1800;

/**
 * Pure, Clutter-Free Auto-Running Spatial 3D Coverflow Stage (01-04):
 * Displays only the clean category-themed architectural cards running automatically
 * through a curved 3D orbital coverflow arc with pointer 3D depth tilt,
 * arriving gold light sweep, and touch swipe / click-to-focus support.
 */
export function SuppliedItems3DShowcase({
  categoryId,
  items,
  itemDescriptions = [],
  theme,
}: SuppliedItems3DShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [manualTick, setManualTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  const total = items.length;
  const safeIdx = Math.min(activeIdx, Math.max(0, total - 1));

  // Pointer depth tilt on the active center Coverflow stage card
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 200, damping: 22 });
  const tiltY = useSpring(rawTiltY, { stiffness: 200, damping: 22 });

  useEffect(() => {
    setActiveIdx(0);
  }, [categoryId]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused || !isInView || total <= 1) return undefined;

    const timerId = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIdx((prev) => (prev + 1) % total);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timerId);
  }, [prefersReduced, isPaused, isInView, total, manualTick]);

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawTiltX.set((0.5 - py) * 7);
    rawTiltY.set((px - 0.5) * 9);
  };

  const resetStageTilt = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const selectLine = (nextIdx: number) => {
    setActiveIdx(((nextIdx % total) + total) % total);
    setManualTick((prev) => prev + 1);
  };

  const handleTouchStart = (e: PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handleTouchEnd = (e: PointerEvent<HTMLDivElement>) => {
    const startX = swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (startX === null || total <= 1) return;
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 42) {
      selectLine(delta < 0 ? safeIdx + 1 : safeIdx - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      data-supplied-3d-bento={categoryId}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onPointerDown={handleTouchStart}
      onPointerUp={handleTouchEnd}
      style={{ perspective: '1600px' }}
      className="relative overflow-hidden rounded-[26px] border border-[#D4AF37]/35 bg-[linear-gradient(180deg,#FFFDF9_0%,#FBF6EA_100%)] px-3 py-8 select-none sm:px-6 sm:py-10 dark:bg-[linear-gradient(180deg,#0E182B_0%,#15243E_100%)]"
    >
      {/* Subtle Theme Ambient Corner Tint */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.accentHex}1F 0%, transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto flex min-h-[245px] max-w-4xl items-center justify-center sm:min-h-[235px]">
        {items.map((item, idx) => {
          let rel = idx - safeIdx;
          if (total > 2) {
            if (rel > total / 2) rel -= total;
            if (rel < -total / 2) rel += total;
          }
          const isCenter = rel === 0;
          const isFlank = Math.abs(rel) === 1;
          const num = String(idx + 1).padStart(2, '0');
          const desc =
            itemDescriptions[idx] ??
            `Commercial and institutional grade ${item.toLowerCase()} supplied cleanly across Bengaluru and client sites.`;

          const translateX = isCenter ? '0%' : rel < 0 ? '-62%' : '62%';
          const rotateY = isCenter ? 0 : rel < 0 ? 22 : -22;
          const rotateZ = isCenter ? 0 : rel < 0 ? -1.4 : 1.4;
          const scale = isCenter ? 1 : isFlank ? 0.84 : 0.7;
          const opacity = isCenter ? 1 : isFlank ? 0.62 : 0;

          return (
            <motion.div
              key={`coverflow-${item}`}
              onClick={() => {
                if (!isCenter) selectLine(idx);
              }}
              onPointerMove={isCenter ? handleStagePointerMove : undefined}
              onPointerLeave={isCenter ? resetStageTilt : undefined}
              animate={
                prefersReduced
                  ? {
                      opacity: isCenter ? 1 : 0,
                      scale: isCenter ? 1 : 0.94,
                    }
                  : {
                      x: translateX,
                      y: isCenter ? -4 : 6,
                      rotateY,
                      rotateZ,
                      scale,
                      opacity,
                      z: isCenter ? 52 : isFlank ? -72 : -150,
                    }
              }
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformStyle: 'preserve-3d',
                zIndex: isCenter ? 30 : isFlank ? 20 : 10,
                pointerEvents: isCenter || isFlank ? 'auto' : 'none',
              }}
              className={cn(
                'w-full max-w-[600px]',
                isCenter ? 'relative' : 'absolute inset-y-0 hidden items-center md:flex',
              )}
            >
              <motion.div
                style={
                  isCenter && canHover && !prefersReduced
                    ? {
                        rotateX: tiltX,
                        rotateY: tiltY,
                        transformStyle: 'preserve-3d',
                        borderColor: theme.accentHex,
                      }
                    : {
                        transformStyle: 'preserve-3d',
                        borderColor: isCenter ? theme.accentHex : 'rgba(212,175,55,0.35)',
                      }
                }
                className={cn(
                  'group relative w-full overflow-hidden rounded-[22px] border-2 bg-white p-6 sm:p-8 dark:bg-[#132036]',
                  isCenter
                    ? 'shadow-[0_26px_60px_-14px_rgba(24,43,73,0.24)]'
                    : 'cursor-pointer shadow-lg',
                )}
              >
                {/* Top Category Theme Bar */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `linear-gradient(90deg, ${theme.accentHex} 0%, #D4AF37 60%, ${theme.secondaryHex} 100%)`,
                  }}
                  className="absolute inset-x-0 top-0 h-[4px]"
                />

                {/* Automatic 3D Arrival Specular Sheen Sweep */}
                {isCenter && !prefersReduced && (
                  <motion.span
                    key={`sheen-${safeIdx}`}
                    aria-hidden="true"
                    initial={{ x: '-120%', opacity: 0.7 }}
                    animate={{ x: '160%', opacity: 0 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    className="pointer-events-none absolute -inset-y-12 left-0 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.65)_50%,transparent_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.18)_50%,transparent_100%)]"
                  />
                )}

                {/* Sculptural Numeral Watermark */}
                <span
                  aria-hidden="true"
                  style={{ color: `${theme.accentHex}14` }}
                  className="pointer-events-none absolute right-6 bottom-3 font-black text-[96px] leading-none tracking-tighter select-none dark:text-white/[0.04]"
                >
                  {num}
                </span>

                <h3 className="relative z-10 text-[19px] leading-snug font-extrabold text-[#182B49] sm:text-[22px] dark:text-white">
                  {item}
                </h3>

                <p className="relative z-10 mt-3 text-[14px] leading-relaxed text-slate-600 sm:text-[15.5px] dark:text-slate-300">
                  {desc}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

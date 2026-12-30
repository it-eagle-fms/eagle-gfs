import { type PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/utils/cn';

type ProductTouchMode = 'flip' | 'orbit' | 'zoom';

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

const TOUCH_MODE_CYCLE: ProductTouchMode[] = ['flip', 'orbit', 'zoom'];

interface ProductRunningPhotoStageProps {
  categoryId: string;
  categoryTitle: string;
  photos: string[];
  altTexts?: readonly string[];
  intervalMs?: number;
  startIndex?: number;
  staggerMs?: number;
  className?: string;
}

/**
 * Clean full-bleed running product photo showcase for Materials Supply detail pages.
 * Features zero overlay pills or clutter on top of product photos while supporting
 * radial touch ripples, swipe/drag flips, and tap-cycled 3D transition modes.
 */
export function ProductRunningPhotoStage({
  categoryId,
  categoryTitle,
  photos,
  altTexts,
  intervalMs = 2800,
  startIndex = 0,
  staggerMs = 0,
  className,
}: ProductRunningPhotoStageProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const uniquePhotos = useMemo(() => {
    const seen = new Set<string>();
    return photos.filter((src) => {
      if (!src || seen.has(src)) return false;
      seen.add(src);
      return true;
    });
  }, [photos]);

  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const [touchMode, setTouchMode] = useState<ProductTouchMode>('flip');
  const [touchPulse, setTouchPulse] = useState(0);
  const [ripples, setRipples] = useState<TouchRipple[]>([]);

  useEffect(() => {
    setActiveIndex(startIndex);
    setSlideDirection(1);
    setRipples([]);
  }, [categoryId, startIndex]);

  useEffect(() => {
    if (prefersReduced || isPaused || uniquePhotos.length <= 1) return undefined;
    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setSlideDirection(1);
        setActiveIndex((prev) => (prev + 1) % uniquePhotos.length);
      }, intervalMs);
    }, staggerMs);
    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [prefersReduced, isPaused, uniquePhotos.length, intervalMs, staggerMs, manualTick]);

  const safeIndex = uniquePhotos.length > 0 ? activeIndex % uniquePhotos.length : 0;
  const activeSrc = uniquePhotos[safeIndex];
  if (!activeSrc) return null;

  const goToIndex = (nextIdx: number, dir?: 1 | -1) => {
    const normalized =
      ((nextIdx % uniquePhotos.length) + uniquePhotos.length) % uniquePhotos.length;
    setSlideDirection(dir ?? (nextIdx >= safeIndex ? 1 : -1));
    setActiveIndex(normalized);
    setManualTick((prev) => prev + 1);
  };

  const spawnRipple = (clientX: number, clientY: number) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setRipples((prev) => [
      ...prev.slice(-2),
      { id, x: clientX - rect.left, y: clientY - rect.top },
    ]);
    setTouchPulse((prev) => prev + 1);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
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
    const nextMode =
      TOUCH_MODE_CYCLE[(TOUCH_MODE_CYCLE.indexOf(touchMode) + 1) % TOUCH_MODE_CYCLE.length];
    setTouchMode(nextMode);

    if (uniquePhotos.length > 1) {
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
        ? { opacity: 0, rotate: slideDirection * -2, scale: 1.08 }
        : { opacity: 0, scale: 1.1 };

  const imageAnimate = prefersReduced
    ? { opacity: 1, scale: 1 }
    : touchMode === 'flip'
      ? { opacity: 1, rotateY: 0, scale: [1.01, 1.05, 1.02] }
      : touchMode === 'orbit'
        ? { opacity: 1, rotate: 0, scale: [1.02, 1.06, 1.02] }
        : { opacity: 1, scale: [1.03, 1.08, 1.04] };

  const imageExit = prefersReduced
    ? { opacity: 0 }
    : touchMode === 'flip'
      ? { opacity: 0, rotateY: slideDirection * -14, scale: 0.98 }
      : touchMode === 'orbit'
        ? { opacity: 0, rotate: slideDirection * 2, scale: 0.97 }
        : { opacity: 0, scale: 0.96 };

  return (
    <div
      ref={stageRef}
      data-product-touch-mode={touchMode}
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
        key={`product-recoil-${touchPulse}`}
        initial={prefersReduced ? false : { scale: touchPulse > 0 ? 0.982 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="relative h-full w-full"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={`${categoryId}-${activeSrc}-${safeIndex}-${touchMode}`}
            src={activeSrc}
            alt={
              altTexts?.[safeIndex] ??
              `${categoryTitle} commercial material supply view ${safeIndex + 1} by Eagle GFS`
            }
            width={960}
            height={720}
            fetchPriority={safeIndex === 0 ? 'high' : 'auto'}
            loading={safeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            initial={imageInitial}
            animate={imageAnimate}
            exit={imageExit}
            transition={{
              opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              rotateY: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
        </AnimatePresence>
      </motion.div>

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
              borderColor: '#D4AF37',
              background: 'radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, transparent 70%)',
            }}
            className="pointer-events-none absolute z-20 h-28 w-28 rounded-full border-2"
          />
        ))}

      {!prefersReduced && touchPulse > 0 && (
        <motion.div
          key={`product-sweep-${touchPulse}`}
          aria-hidden="true"
          initial={{ x: '-115%', opacity: 0.42 }}
          animate={{ x: '135%', opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2/3 bg-[linear-gradient(105deg,transparent_25%,rgba(245,224,142,0.28)_50%,transparent_75%)]"
        />
      )}
    </div>
  );
}

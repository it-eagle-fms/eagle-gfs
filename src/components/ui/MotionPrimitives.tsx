import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { cn } from '@/utils/cn';

const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  once?: boolean;
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 22,
  once = true,
}: RevealBlockProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const offset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
        ? { y: -distance, x: 0 }
        : direction === 'left'
          ? { x: distance, y: 0 }
          : direction === 'right'
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: PREMIUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}

const gridContainerVariants: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.04,
    },
  }),
};

const gridItemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: PREMIUM_EASE },
  },
};

export function StaggerGrid({
  children,
  className,
  staggerDelay = 0.065,
  once = true,
}: StaggerGridProps) {
  const prefersReduced = Boolean(useReducedMotion());
  return (
    <motion.div
      variants={prefersReduced ? undefined : gridContainerVariants}
      custom={staggerDelay}
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once, amount: 'some' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={gridItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}

/**
 * Smooth bidirectional mask reveal with subtle scroll-linked image zoom
 * for portfolio, facility, and company imagery.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  once = true,
}: ImageRevealProps) {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0.2, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.44, delay, ease: PREMIUM_EASE }}
      className={cn('overflow-hidden rounded-[14px]', className)}
    >
      {children}
    </motion.div>
  );
}

interface CountUpValueProps {
  target: number;
  startFrom?: number;
  suffix?: string;
  className?: string;
}

export function CountUpValue({
  target,
  startFrom = 0,
  suffix = '',
  className,
}: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [displayValue, setDisplayValue] = useState(
    prefersReduced ? target : startFrom,
  );

  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const durationMs = 1050;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startFrom + (target - startFrom) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReduced, startFrom, target]);

  return (
    <span ref={ref} className={cn(className)}>
      {displayValue}
      {suffix}
    </span>
  );
}

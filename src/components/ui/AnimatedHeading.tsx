import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/utils/cn';

export interface AnimatedHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'xl' | 'lg' | 'md';
  align?: 'left' | 'center';
  direction?: 'up' | 'down' | 'left' | 'right';
  showBeam?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AnimatedHeadingProps['size']>, string> = {
  xl: 'text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.12] font-black tracking-[-0.025em]',
  lg: 'text-[clamp(1.85rem,3.8vw,3.15rem)] leading-[1.13] font-black tracking-[-0.022em]',
  md: 'text-[clamp(1.65rem,3.2vw,2.65rem)] leading-[1.15] font-extrabold tracking-[-0.02em]',
};

/**
 * Larger corporate heading with bidirectional scroll-triggered reveal and subtle
 * metallic-gold shimmer beam underline (respecting reduced-motion preferences).
 */
export function AnimatedHeading({
  children,
  as = 'h2',
  size = 'xl',
  align = 'left',
  direction = 'up',
  showBeam = true,
  className,
}: AnimatedHeadingProps) {
  const prefersReduced = useReducedMotion();
  const MotionTag =
    as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  const initialOffset =
    direction === 'down'
      ? { y: -18, x: 0 }
      : direction === 'left'
        ? { x: 24, y: 0 }
        : direction === 'right'
          ? { x: -24, y: 0 }
          : { y: 20, x: 0 };

  return (
    <div className={cn(align === 'center' && 'text-center')}>
      <MotionTag
        initial={prefersReduced ? false : { opacity: 0, ...initialOffset, scale: 0.985 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'font-[var(--font-heading)]',
          SIZE_CLASSES[size],
          className,
        )}
      >
        {children}
      </MotionTag>

      {showBeam && (
        <span
          aria-hidden="true"
          className={cn(
            'relative mt-3 block h-[3px] w-28 overflow-hidden rounded-full bg-[#D4AF37]/25 sm:w-36',
            align === 'center' && 'mx-auto',
          )}
        >
          {!prefersReduced && (
            <motion.span
              initial={{ x: '-100%' }}
              animate={{ x: '220%' }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="block h-full w-1/2 rounded-full bg-[linear-gradient(90deg,transparent_0%,#D4AF37_30%,#FFF2B2_65%,transparent_100%)]"
            />
          )}
        </span>
      )}
    </div>
  );
}

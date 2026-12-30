import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  hoverLift?: boolean;
  padding?: CardPadding;
  bordered?: boolean;
  children?: ReactNode;
}

const paddingClasses: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  hoverLift = false,
  padding = 'md',
  bordered = true,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -4 } : undefined}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'rounded-[var(--radius-lg)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-200',
        bordered && 'border border-[var(--border-default)]',
        hoverLift &&
          'hover:border-[var(--color-primary-400)] hover:shadow-[var(--shadow-card-hover)]',
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

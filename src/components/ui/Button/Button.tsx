import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'eg-btn-gold font-bold shadow-[0_6px_18px_rgba(212,175,55,0.28)]',
  secondary:
    'bg-[#182B49] text-white hover:bg-[#111E33] shadow-sm hover:shadow-md dark:bg-white/10 dark:text-[#F5E08E]',
  outline:
    'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:border-[#D4AF37] hover:text-[#182B49] dark:hover:text-[#F5E08E]',
  ghost:
    'bg-transparent text-[var(--text-heading)] hover:bg-[var(--bg-surface-muted)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[14px] gap-1.5 rounded-[var(--radius-sm)]',
  md: 'h-11 px-5 text-[14px] gap-2 rounded-[var(--radius-md)]',
  lg: 'h-12 px-6 text-[16px] gap-2.5 rounded-[var(--radius-md)]',
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  disabled,
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { y: -1, scale: 1.015 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={cn(
        'group inline-flex cursor-pointer items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-500)] disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:scale-105">
            {leftIcon}
          </span>
        )
      )}
      {children}
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-1">
          {rightIcon}
        </span>
      )}
    </motion.button>
  );
}

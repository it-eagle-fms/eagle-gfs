import { type ReactNode } from 'react';
import { Award } from 'lucide-react';
import { cn } from '@/utils/cn';

export type BadgeVariant = 'primary' | 'neutral' | 'success' | 'error' | 'top-rated';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary:
    'bg-[var(--bg-tint)] text-[var(--color-primary-700)] dark:text-[var(--color-primary-200)] border border-[var(--color-primary-200)] dark:border-[var(--color-primary-800)]',
  neutral:
    'bg-[var(--bg-surface-muted)] text-[var(--text-body)] border border-[var(--border-default)]',
  success:
    'bg-[var(--status-success-bg)] text-[var(--status-success-text)] border border-[var(--status-success-border)]',
  error:
    'bg-[var(--status-error-bg)] text-[var(--status-error-text)] border border-[var(--status-error-border)]',
  // accent-500 (#F59E0B) reserved exclusively for Top Rated badges & star ratings
  'top-rated':
    'bg-[var(--color-accent-500)] text-[var(--color-navy-900)] border border-amber-600/20 font-semibold',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-[12px] leading-[18px] gap-1',
  md: 'px-3 py-1 text-[13px] leading-[18px] gap-1.5',
};

export function Badge({
  variant = 'neutral',
  size = 'sm',
  icon,
  children,
  className,
}: BadgeProps) {
  const resolvedIcon =
    icon ??
    (variant === 'top-rated' ? (
      <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : null);

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-full)] font-medium whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {resolvedIcon && <span className="inline-flex shrink-0">{resolvedIcon}</span>}
      {children}
    </span>
  );
}

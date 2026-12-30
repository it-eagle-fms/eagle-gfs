import { cn } from '@/utils/cn';

export type SkeletonVariant = 'text' | 'circle' | 'rect' | 'card';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  lines?: number;
  width?: string | number;
  height?: string | number;
  className?: string;
}

export function Skeleton({
  variant = 'rect',
  lines = 3,
  width,
  height,
  className,
}: SkeletonProps) {
  const baseClass =
    'animate-pulse bg-[var(--skeleton-base)]';

  if (variant === 'text') {
    return (
      <div className={cn('flex flex-col gap-2.5', className)} aria-hidden="true">
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={cn(
              baseClass,
              'h-4 rounded-[var(--radius-sm)]',
              index === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full',
            )}
          />
        ))}
      </div>
    );
  }

  if (variant === 'circle') {
    return (
      <div
        aria-hidden="true"
        style={{ width: width ?? 48, height: height ?? 48 }}
        className={cn(baseClass, 'rounded-full', className)}
      />
    );
  }

  if (variant === 'card') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]',
          className,
        )}
      >
        <div className="flex items-center gap-3">
          <div className={cn(baseClass, 'h-11 w-11 rounded-full')} />
          <div className="flex-1 space-y-2">
            <div className={cn(baseClass, 'h-4 w-1/2 rounded-[var(--radius-sm)]')} />
            <div className={cn(baseClass, 'h-3 w-1/3 rounded-[var(--radius-sm)]')} />
          </div>
        </div>
        <div className="mt-5 space-y-2.5">
          <div className={cn(baseClass, 'h-4 w-full rounded-[var(--radius-sm)]')} />
          <div className={cn(baseClass, 'h-4 w-5/6 rounded-[var(--radius-sm)]')} />
          <div className={cn(baseClass, 'h-4 w-2/3 rounded-[var(--radius-sm)]')} />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ width, height }}
      className={cn(baseClass, 'h-24 w-full rounded-[var(--radius-md)]', className)}
    />
  );
}

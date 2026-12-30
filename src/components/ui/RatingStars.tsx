import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/utils/cn';

export type RatingStarsSize = 'sm' | 'md' | 'lg';

export interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: RatingStarsSize;
  showValue?: boolean;
  reviewCount?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

const starSizes: Record<RatingStarsSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function RatingStars({
  rating,
  maxStars = 5,
  size = 'md',
  showValue = false,
  reviewCount,
  interactive = false,
  onChange,
  className,
}: RatingStarsProps) {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const activeRating = hoveredRating ?? rating;
  const clamped = Math.max(0, Math.min(maxStars, activeRating));

  return (
    <div
      className={cn('inline-flex items-center gap-2', className)}
      aria-label={`Rated ${rating.toFixed(1)} out of ${maxStars} stars`}
    >
      <div
        className="inline-flex items-center gap-0.5"
        onMouseLeave={() => interactive && setHoveredRating(null)}
      >
        {Array.from({ length: maxStars }, (_, index) => {
          const starValue = index + 1;
          const fillPercentage = Math.max(0, Math.min(1, clamped - index)) * 100;

          const starGraphic = (
            <span className={cn('relative inline-block', starSizes[size])}>
              <Star
                className={cn(
                  starSizes[size],
                  'text-slate-300 dark:text-slate-600',
                )}
                aria-hidden="true"
              />
              {fillPercentage > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercentage}%` }}
                >
                  <Star
                    className={cn(
                      starSizes[size],
                      'fill-[var(--color-accent-500)] text-[var(--color-accent-500)]',
                    )}
                    aria-hidden="true"
                  />
                </span>
              )}
            </span>
          );

          if (interactive) {
            return (
              <button
                key={starValue}
                type="button"
                onMouseEnter={() => setHoveredRating(starValue)}
                onClick={() => onChange?.(starValue)}
                aria-label={`Rate ${starValue} out of ${maxStars} stars`}
                className="cursor-pointer rounded-xs p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[var(--color-primary-500)]"
              >
                {starGraphic}
              </button>
            );
          }

          return <span key={starValue}>{starGraphic}</span>;
        })}
      </div>

      {(showValue || reviewCount !== undefined) && (
        <span className="text-small inline-flex items-center gap-1 text-[var(--text-body)]">
          {showValue && (
            <strong className="font-semibold text-[var(--text-heading)]">
              {rating.toFixed(1)}
            </strong>
          )}
          {reviewCount !== undefined && (
            <span className="text-[var(--text-muted)]">
              ({reviewCount.toLocaleString()} reviews)
            </span>
          )}
        </span>
      )}
    </div>
  );
}

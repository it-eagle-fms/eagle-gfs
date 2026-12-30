import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { cn } from '@/utils/cn';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name: string;
  size?: AvatarSize;
  verified?: boolean;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
};

const badgeSizes: Record<AvatarSize, string> = {
  sm: 'h-3.5 w-3.5 -right-0.5 -bottom-0.5',
  md: 'h-4 w-4 -right-0.5 -bottom-0.5',
  lg: 'h-5 w-5 -right-0.5 -bottom-0.5',
  xl: 'h-6 w-6 right-0 bottom-0',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'EG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  verified = false,
  className,
}: AvatarProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      <div
        className={cn(
          'flex items-center justify-center overflow-hidden rounded-[var(--radius-full)] border border-[var(--border-default)] bg-[var(--bg-tint)] font-semibold text-[var(--color-primary-700)] dark:text-[var(--color-primary-200)]',
          sizeClasses[size],
        )}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-label={name}>{getInitials(name)}</span>
        )}
      </div>

      {verified && (
        <span
          title="Verified Eagle GFS Professional"
          className={cn(
            'absolute inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--color-success)]',
            badgeSizes[size],
          )}
        >
          <BadgeCheck className="h-full w-full" aria-label="Verified" />
        </span>
      )}
    </div>
  );
}

import { type ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface FieldWrapperProps {
  htmlFor: string;
  messageId: string;
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  trailingMeta?: ReactNode;
  containerClassName?: string;
  children: ReactNode;
}

export function FieldWrapper({
  htmlFor,
  messageId,
  label,
  required,
  hint,
  error,
  trailingMeta,
  containerClassName,
  children,
}: FieldWrapperProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="text-small font-medium text-[var(--text-heading)]"
        >
          {label}
          {required && (
            <span className="ml-1 text-[var(--status-error-text)]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {children}

      {(error || hint || trailingMeta) && (
        <div className="flex items-start justify-between gap-2">
          {error ? (
            <p
              id={messageId}
              role="alert"
              className="text-caption inline-flex items-center gap-1 text-[var(--status-error-text)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {error}
            </p>
          ) : hint ? (
            <p id={messageId} className="text-caption text-[var(--text-muted)]">
              {hint}
            </p>
          ) : (
            <span />
          )}

          {trailingMeta}
        </div>
      )}
    </div>
  );
}

import { type InputHTMLAttributes, type ReactNode, useId } from 'react';
import { FieldWrapper } from '@/components/ui/FieldWrapper';
import {
  FIELD_BASE_CLASSES,
  getFieldStateClasses,
} from '@/components/ui/fieldStyles';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  id,
  className,
  containerClassName,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  return (
    <FieldWrapper
      htmlFor={inputId}
      messageId={messageId}
      label={label}
      required={props.required}
      hint={hint}
      error={error}
      containerClassName={containerClassName}
    >
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 inline-flex text-[var(--text-muted)]">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? messageId : undefined}
          className={cn(
            FIELD_BASE_CLASSES,
            getFieldStateClasses(Boolean(error)),
            'h-11 px-3.5',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            className,
          )}
          {...props}
        />
        {rightIcon && (
          <span className="pointer-events-none absolute right-3.5 inline-flex text-[var(--text-muted)]">
            {rightIcon}
          </span>
        )}
      </div>
    </FieldWrapper>
  );
}

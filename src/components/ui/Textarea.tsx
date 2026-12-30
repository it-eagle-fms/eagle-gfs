import { type TextareaHTMLAttributes, useId } from 'react';
import { FieldWrapper } from '@/components/ui/FieldWrapper';
import {
  FIELD_BASE_CLASSES,
  getFieldStateClasses,
} from '@/components/ui/fieldStyles';
import { cn } from '@/utils/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  showCount?: boolean;
  containerClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  showCount = false,
  maxLength,
  value,
  id,
  rows = 4,
  className,
  containerClassName,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <FieldWrapper
      htmlFor={textareaId}
      messageId={messageId}
      label={label}
      required={props.required}
      hint={hint}
      error={error}
      containerClassName={containerClassName}
      trailingMeta={
        showCount && maxLength !== undefined ? (
          <span className="text-caption shrink-0 text-[var(--text-muted)]">
            {currentLength}/{maxLength}
          </span>
        ) : undefined
      }
    >
      <textarea
        id={textareaId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? messageId : undefined}
        className={cn(
          FIELD_BASE_CLASSES,
          getFieldStateClasses(Boolean(error)),
          'px-3.5 py-2.5',
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}

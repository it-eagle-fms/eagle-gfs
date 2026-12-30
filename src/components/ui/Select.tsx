import { type SelectHTMLAttributes, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { FieldWrapper } from '@/components/ui/FieldWrapper';
import {
  FIELD_BASE_CLASSES,
  getFieldStateClasses,
} from '@/components/ui/fieldStyles';
import { cn } from '@/utils/cn';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  options?: SelectOption[];
  containerClassName?: string;
}

export function Select({
  label,
  hint,
  error,
  placeholder,
  options,
  children,
  id,
  className,
  containerClassName,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const messageId = `${selectId}-message`;

  return (
    <FieldWrapper
      htmlFor={selectId}
      messageId={messageId}
      label={label}
      required={props.required}
      hint={hint}
      error={error}
      containerClassName={containerClassName}
    >
      <div className="relative flex items-center">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? messageId : undefined}
          className={cn(
            FIELD_BASE_CLASSES,
            getFieldStateClasses(Boolean(error)),
            'h-11 appearance-none pr-10 pl-3.5',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-[var(--text-muted)]"
          aria-hidden="true"
        />
      </div>
    </FieldWrapper>
  );
}

export const FIELD_BASE_CLASSES =
  'w-full rounded-[var(--radius-md)] border bg-[var(--bg-surface)] text-[16px] text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-[var(--bg-surface-muted)] disabled:opacity-60';

export function getFieldStateClasses(hasError: boolean): string {
  return hasError
    ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/20'
    : 'border-[var(--border-default)] focus:border-[var(--color-primary-600)] focus:ring-[var(--color-primary-500)]/20';
}

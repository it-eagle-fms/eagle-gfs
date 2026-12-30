import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  content: ReactNode;
}

export type TabsVariant = 'underline' | 'pill';

export interface TabsProps {
  items: TabItem[];
  variant?: TabsVariant;
  defaultTabId?: string;
  activeTabId?: string;
  onChange?: (tabId: string) => void;
  className?: string;
}

export function Tabs({
  items,
  variant = 'underline',
  defaultTabId,
  activeTabId,
  onChange,
  className,
}: TabsProps) {
  const indicatorGroupId = useId();
  const [internalActiveId, setInternalActiveId] = useState(
    defaultTabId ?? items[0]?.id ?? '',
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentTabId = activeTabId ?? internalActiveId;
  const activeTab = items.find((item) => item.id === currentTabId) ?? items[0];

  const selectTab = (id: string) => {
    if (activeTabId === undefined) {
      setInternalActiveId(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + items.length) % items.length;
    const nextTab = items[nextIndex];
    if (nextTab) {
      selectTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  if (items.length === 0) return null;

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        aria-orientation="horizontal"
        className={cn(
          'flex flex-wrap items-center gap-1',
          variant === 'underline'
            ? 'border-b border-[var(--border-default)] gap-2'
            : 'inline-flex rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-muted)] p-1',
        )}
      >
        {items.map((item, index) => {
          const isActive = item.id === activeTab?.id;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${indicatorGroupId}-${item.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`tabpanel-${indicatorGroupId}-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                'relative inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-left text-[12.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-primary-500)] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[14px]',
                variant === 'pill' && 'rounded-[var(--radius-sm)]',
                isActive
                  ? variant === 'pill'
                    ? 'text-[var(--text-heading)]'
                    : 'text-[var(--text-primary-link)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]',
              )}
            >
              {isActive && variant === 'pill' && (
                <motion.span
                  layoutId={`tab-pill-${indicatorGroupId}`}
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.32 }}
                  className="absolute inset-0 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] shadow-xs"
                />
              )}

              <span className="relative z-10 inline-flex items-center gap-2">
                {item.icon && <span className="inline-flex shrink-0">{item.icon}</span>}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-[var(--bg-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary-link)]">
                    {item.badge}
                  </span>
                )}
              </span>

              {isActive && variant === 'underline' && (
                <motion.span
                  layoutId={`tab-underline-${indicatorGroupId}`}
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.32 }}
                  className="absolute right-0 -bottom-px left-0 h-0.5 bg-[var(--color-primary-600)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`tabpanel-${indicatorGroupId}-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${indicatorGroupId}-${activeTab.id}`}
          className="pt-5"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}

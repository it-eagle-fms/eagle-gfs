import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface EyebrowBadgeProps {
  children: ReactNode;
  icon?: LucideIcon;
  tone?: 'light' | 'navy' | 'gold';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<EyebrowBadgeProps['tone']>, string> = {
  light:
    'border-[#D4AF37]/80 bg-[#FFF8E7] text-[#8A6811] shadow-[0_8px_22px_rgba(212,175,55,0.18)] dark:bg-[#182B49] dark:text-[#F5E08E]',
  navy:
    'border-[#D4AF37]/80 bg-[#111E33] text-[#F5E08E] shadow-[0_8px_22px_rgba(17,30,51,0.35)]',
  gold: 'eg-btn-gold border-[#F5E08E]/90 shadow-[0_8px_22px_rgba(212,175,55,0.28)]',
};

/**
 * Enlarged metallic-gold animated section eyebrow badge shared across homepage
 * and product/service sections (respects reduced-motion preferences).
 */
export function EyebrowBadge({
  children,
  icon: Icon,
  tone = 'light',
  className,
}: EyebrowBadgeProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { scale: 1.03 }}
      className={cn(
        'relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full border-2 px-5 py-2 text-[13.5px] font-extrabold tracking-[0.15em] uppercase sm:px-7 sm:py-2.5 sm:text-[16.5px] md:text-[17.5px]',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          initial={{ x: '-130%' }}
          animate={{ x: '240%' }}
          transition={{
            duration: 2.3,
            repeat: Infinity,
            repeatDelay: 2.6,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.28)_50%,transparent_100%)]"
        />
      )}
      {Icon ? (
        <Icon className="relative z-10 h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
      ) : (
        <span
          className={cn(
            'relative z-10 h-2.5 w-2.5 shrink-0 rounded-full',
            tone === 'gold' ? 'bg-[#182B49]' : 'bg-[#D4AF37]',
          )}
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.div>
  );
}

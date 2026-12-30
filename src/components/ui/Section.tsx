import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedHeading } from '@/components/ui/AnimatedHeading';
import { Container } from '@/components/ui/Container';
import { cn } from '@/utils/cn';

export type SectionSurface = 'default' | 'muted' | 'navy';
export type SectionAlign = 'left' | 'center';

export interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  subtitle?: string;
  align?: SectionAlign;
  surface?: SectionSurface;
  animate?: boolean;
  backdrop?: ReactNode;
  className?: string;
  headerClassName?: string;
  children: ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  default: 'bg-transparent text-[var(--text-body)]',
  muted: 'bg-[var(--bg-surface)]/82 text-[var(--text-body)]',
  navy: 'bg-[var(--bg-navy)] text-[var(--text-on-navy)]',
};

export function Section({
  id,
  eyebrow,
  title,
  highlightedTitle,
  subtitle,
  align = 'left',
  surface = 'default',
  animate = true,
  backdrop,
  className,
  headerClassName,
  children,
}: SectionProps) {
  const isNavy = surface === 'navy';
  const prefersReduced = Boolean(useReducedMotion());
  const hasHeader = Boolean(eyebrow || title || highlightedTitle || subtitle);

  const headerContent = hasHeader ? (
    <div
      className={cn(
        'mb-6 max-w-5xl md:mb-8',
        align === 'center' && 'mx-auto text-center',
        headerClassName,
      )}
    >
      {eyebrow && (
        <div className={cn('mb-3 sm:mb-3.5', align === 'center' && 'flex justify-center')}>
          <motion.span
            whileHover={prefersReduced ? undefined : { scale: 1.03 }}
            className={cn(
              'relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full px-5 py-2 text-[13px] font-extrabold tracking-[0.15em] uppercase shadow-md sm:px-7 sm:py-2.5 sm:text-[16px] sm:tracking-[0.18em] md:text-[18px]',
              isNavy
                ? 'eg-btn-gold border-2 border-[#F5E08E]/90'
                : 'border-2 border-[#D4AF37]/85 bg-[#182B49] text-[#F5E08E] shadow-[0_10px_26px_rgba(24,43,73,0.2)]',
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
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.26)_50%,transparent_100%)]"
              />
            )}
            <span
              className={cn(
                'relative z-10 h-2.5 w-2.5 shrink-0 rounded-full sm:h-3 sm:w-3',
                isNavy ? 'bg-[#182B49]' : 'bg-[#F5E08E]',
                !prefersReduced && 'animate-pulse',
              )}
              aria-hidden="true"
            />
            <span className="relative z-10">{eyebrow}</span>
          </motion.span>
        </div>
      )}
      {(title || highlightedTitle) && (
        <AnimatedHeading
          as="h2"
          size="xl"
          align={align}
          className={isNavy ? 'text-white' : 'text-[var(--text-heading)]'}
        >
          {title}
          {highlightedTitle ? (
            <>
              {title ? ' ' : ''}
              <span className="mt-1 inline-block rounded-xl bg-[linear-gradient(135deg,#D4AF37_0%,#F5E08E_55%,#B8860B_100%)] px-2.5 py-0.5 text-[#182B49] shadow-[0_8px_24px_rgba(212,175,55,0.3)] sm:mt-0 sm:px-3.5">
                {highlightedTitle}
              </span>
            </>
          ) : null}
        </AnimatedHeading>
      )}
      {subtitle && (
        <p
          className={cn(
            'mt-3.5 max-w-3xl text-[15px] leading-relaxed sm:mt-4 sm:text-[18px] sm:leading-[29px] md:text-[20px] md:leading-[32px]',
            align === 'center' && 'mx-auto',
            isNavy ? 'text-slate-300' : 'text-[var(--text-muted)]',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  ) : null;

  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden py-7 sm:py-10 md:py-12',
        surfaceClasses[surface],
        className,
      )}
    >
      {backdrop ??
        (surface !== 'default' && (
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -top-28 right-[8%] h-72 w-72 rounded-full opacity-55',
              isNavy
                ? 'bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_72%)]'
                : 'bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,rgba(59,130,246,0.05)_55%,transparent_75%)]',
            )}
          />
        ))}
      <Container className="relative z-10">
        {animate && headerContent ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {headerContent}
          </motion.div>
        ) : (
          <div className="relative z-10">{headerContent}</div>
        )}
        {animate ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.25, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        ) : (
          children
        )}
      </Container>
    </section>
  );
}

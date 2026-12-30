import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSiteContent } from '@/store/siteContentContext';

const INTRO_SESSION_KEY = 'eg_brand_intro_seen_v1';

/**
 * Full-screen branded logo reveal shown once per session on initial entry.
 * Uses the original circular Eagle GFS emblem with a zoom, gold ring halo, and light sweep.
 */
export function BrandIntroOverlay() {
  const { content } = useSiteContent();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage quota / private mode restrictions
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
      }
    };

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1350);

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="eg-brand-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#F8FAFC_58%,#FFF8E7_100%)] px-6 text-[#182B49] dark:bg-[radial-gradient(circle_at_50%_40%,#182B49_0%,#111E33_65%,#080F1A_100%)] dark:text-white"
          aria-label="Eagle GFS introduction"
          role="dialog"
          aria-modal="true"
        >
          {/* Subtle architectural metallic reflection */}
          <div
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(245,224,142,0.12)_0%,rgba(212,175,55,0.04)_52%,transparent_75%)] blur-2xl sm:h-[420px] sm:w-[420px]"
            aria-hidden="true"
          />

          {/* Subtle architectural grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(24,43,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,43,73,0.035)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(212,175,55,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.06)_1px,transparent_1px)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Circular Rotating Metallic Gold Halo + Emblem */}
            <div className="relative flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.72, rotate: -25 }}
                animate={{ opacity: 1, scale: 1, rotate: 95 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-32 w-32 rounded-full border-2 border-dashed border-[#D4AF37]/65 sm:h-40 sm:w-40"
                aria-hidden="true"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-2 ring-3 ring-[#D4AF37] shadow-[0_0_50px_rgba(245,224,142,0.38)] sm:h-28 sm:w-28"
              >
                <img
                  src={content.photos.brandLogo}
                  alt={`${content.brand.name} logo`}
                  width={112}
                  height={112}
                  decoding="async"
                  className="h-full w-full rounded-full object-contain"
                />
                {/* Sweeping Light Sheen Across Emblem */}
                <motion.span
                  initial={{ x: '-130%' }}
                  animate={{ x: '150%' }}
                  transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.65)_50%,transparent_100%)]"
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            {/* Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <span className="block font-[var(--font-heading)] text-[26px] font-black tracking-tight text-[#182B49] sm:text-[32px] dark:text-white">
                {content.brand.name}
              </span>
              <span className="eg-gold-text-light dark:eg-gold-text mt-1 block text-[12px] font-bold tracking-[0.28em] uppercase sm:text-[13px]">
                {content.brand.tagline}
              </span>
            </motion.div>

            {/* Sleek Metallic Gold Progress Bar */}
            <div className="mt-6 h-[3px] w-44 overflow-hidden rounded-full bg-[#182B49]/10 sm:w-56 dark:bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-[linear-gradient(90deg,#B8860B_0%,#F7E7A1_50%,#D4AF37_100%)]"
              />
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setVisible(false);
              }}
              className="mt-5 cursor-pointer text-[11px] font-medium tracking-wider text-slate-600 uppercase transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
            >
              Enter Site →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

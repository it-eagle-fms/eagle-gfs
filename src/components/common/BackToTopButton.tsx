import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  inline?: boolean;
}

/**
 * Floating Back-to-Top button aligned cleanly with the bottom-right support dock on scroll.
 */
export function BackToTopButton({ inline = false }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={inline ? { opacity: 0, scale: 0.85, x: 8 } : { opacity: 0, y: 12, scale: 0.9 }}
          animate={inline ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, y: 0, scale: 1 }}
          exit={inline ? { opacity: 0, scale: 0.85, x: 8 } : { opacity: 0, y: 10, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
          title="Back to top"
          className={
            inline
              ? 'inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/65 bg-white/95 text-[#8A6811] shadow-[0_6px_18px_rgba(24,43,73,0.14)] backdrop-blur-md transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:bg-[#182B49]/95 dark:text-[#F5E08E] dark:hover:bg-[#1e3558]'
              : 'fixed right-[max(0.75rem,var(--eg-safe-right))] bottom-[calc(4rem+var(--eg-safe-bottom))] z-40 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/65 bg-white/95 text-[#8A6811] shadow-[0_6px_18px_rgba(24,43,73,0.14)] backdrop-blur-md transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:bg-[#182B49]/95 dark:text-[#F5E08E] dark:hover:bg-[#1e3558]'
          }
        >
          <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

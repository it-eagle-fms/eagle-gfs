import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import eagleLogo from '@/assets/images/eagle-logo.webp';

/**
 * Brief, non-blocking 3D rotating logo transition with electric-blue light sweep
 * displayed whenever navigating between pages (including browser back/forward).
 */
export function RouteTransitionOverlay() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);
  const [transitionKey, setTransitionKey] = useState<string | null>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    if (prefersReduced) {
      return undefined;
    }

    const activeKey = `${pathname}-${Date.now()}`;
    setTransitionKey(activeKey);

    const timer = window.setTimeout(() => {
      setTransitionKey((current) => (current === activeKey ? null : current));
    }, 420);

    return () => window.clearTimeout(timer);
  }, [pathname, prefersReduced]);

  return (
    <AnimatePresence>
      {transitionKey && !prefersReduced && (
        <motion.div
          key={transitionKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.14 } }}
          exit={{ opacity: 0, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-white/60 backdrop-blur-[3px] dark:bg-[#0D1627]/70"
          aria-hidden="true"
        >
          {/* Top Metallic Gold Light Shimmer Progress Bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 h-[3px] origin-left bg-[linear-gradient(90deg,#B8860B_0%,#F7E7A1_50%,#D4AF37_100%)] shadow-[0_0_16px_rgba(245,224,142,0.8)]"
          />

          {/* Subtle Metallic Gold Screen-Wide Diagonal Light Sweep */}
          <motion.div
            initial={{ x: '-110%' }}
            animate={{ x: '115%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.14)_50%,transparent_100%)]"
          />

          {/* Subtle Circular Logo Reveal Container */}
          <div style={{ perspective: '900px' }} className="relative flex flex-col items-center justify-center gap-3">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(245,224,142,0.16)_0%,transparent_75%)] blur-xl" />

              <motion.div
                initial={{ opacity: 0, scale: 0.78, rotateY: -65 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 1.06, rotateY: 28 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative flex h-18 w-18 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4AF37] bg-white p-1.5 shadow-[0_14px_40px_rgba(24,43,73,0.16),0_0_24px_rgba(212,175,55,0.28)] sm:h-20 sm:w-20"
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white p-1.5">
                  <img
                    src={eagleLogo}
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                  {/* Crisp Light Specular Sheen Across Emblem */}
                  <motion.span
                    initial={{ x: '-130%' }}
                    animate={{ x: '150%' }}
                    transition={{ duration: 0.36, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.55)_50%,transparent_100%)]"
                  />
                </div>
              </motion.div>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, delay: 0.06 }}
              className="rounded-full border border-[#D4AF37]/50 bg-white/95 px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#182B49] uppercase shadow-sm dark:bg-[#182B49]/95 dark:text-[#F5E08E]"
            >
              Eagle GFS
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

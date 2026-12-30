import { motion } from 'framer-motion';
import eagleLogo from '@/assets/images/eagle-logo.webp';

export function PageLoader() {
  return (
    <div
      className="flex min-h-[52vh] flex-col items-center justify-center gap-3 px-4"
      role="status"
      aria-label="Loading page"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/25 border-t-[#D4AF37]"
          aria-hidden="true"
        />
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5 shadow-md ring-1 ring-[#D4AF37]/40">
          <img
            src={eagleLogo}
            alt="Eagle GFS loading emblem"
            width={44}
            height={44}
            className="h-full w-full object-contain"
          />
        </span>
      </div>
      <div className="flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.2em] text-[#8A6811] uppercase dark:text-[#F5E08E]">
          Eagle GFS
        </span>
        <span className="mt-0.5 text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
          Loading…
        </span>
      </div>
    </div>
  );
}

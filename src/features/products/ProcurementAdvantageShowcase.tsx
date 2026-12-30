import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Building2, ShieldCheck, Truck } from 'lucide-react';
import { type MaterialStageTheme } from '@/constants/material3dDecks';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

interface ProcurementAdvantageShowcaseProps {
  categoryId: string;
  theme: MaterialStageTheme;
}

const ADVANTAGE_PILLARS = [
  {
    id: 'brands',
    num: '01',
    tag: 'OEM Certified',
    icon: ShieldCheck,
    title: 'Approved Commercial Brands',
    desc: 'Supplied across trusted partner manufacturers matched cleanly to your property technical requirements.',
  },
  {
    id: 'combined',
    num: '02',
    tag: 'Single Vendor',
    icon: Building2,
    title: 'Combined With Maintenance',
    desc: 'Pair supply deliveries directly with electrical, plumbing, carpentry, or housekeeping work under one vendor.',
  },
  {
    id: 'scheduled',
    num: '03',
    tag: 'On-Time Dispatch',
    icon: Truck,
    title: 'Scheduled Replenishment',
    desc: 'Single-order consolidation and predictable monthly or weekly delivery schedules across active sites.',
  },
] as const;

const RELAY_CYCLE_MS = 2100;

/**
 * Unique Animated 3-Stage Kinetic Relay Showcase for Procurement Advantage.
 * Distinct from Coverflow & Hero stages: features a sequential 3D domino wave
 * across all 3 pillars paired with 3 unique per-card icon animations (Shield 3D spin,
 * Dual-Trade Elevation Pulse, and Delivery Truck Kinetic Route Glide).
 */
export function ProcurementAdvantageShowcase({
  categoryId,
  theme,
}: ProcurementAdvantageShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [tiltState, setTiltState] = useState<{
    idx: number;
    rx: number;
    ry: number;
  } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused || !isInView) return undefined;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % ADVANTAGE_PILLARS.length);
    }, RELAY_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [prefersReduced, isPaused, isInView]);

  const handleCardPointerMove = (idx: number, e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTiltState({
      idx,
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  return (
    <div
      ref={rootRef}
      data-procurement-relay={categoryId}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setTiltState(null);
      }}
      style={{ perspective: '1400px' }}
      className="relative"
    >
      {/* Desktop Animated Horizontal Energy Conduit Linking All 3 Pillars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-[2px] overflow-hidden rounded-full bg-[#D4AF37]/25 md:block"
      >
        <motion.div
          animate={
            prefersReduced
              ? { width: '100%' }
              : {
                  x: activeIndex === 0 ? '0%' : activeIndex === 1 ? '100%' : '200%',
                }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${theme.accentHex} 45%, #F5E08E 100%)`,
          }}
          className="h-full w-1/3 rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ADVANTAGE_PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isWaveActive = idx === activeIndex;
          const customTilt = tiltState?.idx === idx ? tiltState : null;

          // Unique idle stepped 3D orientation so the triad reads as an architectural arc
          const baseRotateY = idx === 0 ? 3 : idx === 2 ? -3 : 0;
          const rotX = customTilt ? customTilt.rx : isWaveActive ? 2.5 : 0;
          const rotY = customTilt ? customTilt.ry : isWaveActive ? 0 : baseRotateY;

          return (
            <motion.div
              key={pillar.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              onPointerMove={(e) => handleCardPointerMove(idx, e)}
              onPointerLeave={() => setTiltState(null)}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: isWaveActive ? -10 : 0,
                      scale: isWaveActive ? 1.02 : 0.99,
                      rotateX: rotX,
                      rotateY: rotY,
                    }
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformStyle: 'preserve-3d',
                borderColor: isWaveActive ? theme.accentHex : 'rgba(212,175,55,0.35)',
              }}
              className={cn(
                'group relative cursor-pointer overflow-hidden rounded-[20px] border-2 bg-[var(--bg-surface)] p-6 transition-shadow duration-300',
                isWaveActive
                  ? 'shadow-[0_22px_48px_-14px_rgba(24,43,73,0.22),0_0_20px_rgba(212,175,55,0.12)]'
                  : 'shadow-[var(--eg-shadow-card)] hover:border-[#D4AF37]',
              )}
            >
              {/* Glowing Animated Top Beam Sweeping When Active in Relay */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scaleX: isWaveActive ? 1 : 0.25,
                  opacity: isWaveActive ? 1 : 0.45,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: `linear-gradient(90deg, ${theme.accentHex} 0%, #D4AF37 65%, ${theme.secondaryHex} 100%)`,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px] origin-left"
              />

              {/* Unique Subtle Background Index Watermark */}
              <span
                aria-hidden="true"
                style={{ color: isWaveActive ? `${theme.accentHex}16` : 'rgba(24,43,73,0.045)' }}
                className="pointer-events-none absolute right-5 bottom-2 font-black text-[76px] leading-none tracking-tighter select-none dark:text-white/[0.04]"
              >
                {pillar.num}
              </span>

              {/* Top Row: Distinct Per-Card Animated Icon Box + Tag */}
              <div
                style={{ transform: 'translateZ(20px)' }}
                className="relative z-10 flex items-center justify-between gap-2"
              >
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#182B49] text-[#F5E08E] shadow-sm">
                  {/* Animation A (Card 01): Expanding Shield Certification Pulse Ring */}
                  {idx === 0 && isWaveActive && !prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.85, opacity: 0.7 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                      style={{ borderColor: theme.accentHex }}
                      className="pointer-events-none absolute inset-0 rounded-xl border-2"
                    />
                  )}

                  {/* Unique Motion Per Card Icon */}
                  {idx === 0 && (
                    <motion.div
                      animate={
                        isWaveActive && !prefersReduced
                          ? { rotateY: [0, 360], scale: [1, 1.12, 1] }
                          : { rotateY: 0, scale: 1 }
                      }
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  )}

                  {idx === 1 && (
                    <motion.div
                      animate={
                        isWaveActive && !prefersReduced
                          ? { y: [0, -3, 0], rotateZ: [0, -6, 6, 0], scale: [1, 1.12, 1] }
                          : { y: 0, rotateZ: 0, scale: 1 }
                      }
                      transition={{ duration: 0.85, ease: 'easeInOut' }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  )}

                  {idx === 2 && (
                    <motion.div
                      animate={
                        isWaveActive && !prefersReduced
                          ? { x: [-4, 4, 0], rotateZ: [0, -4, 0] }
                          : { x: 0, rotateZ: 0 }
                      }
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  )}
                </div>

                <span
                  style={
                    isWaveActive
                      ? {
                          borderColor: `${theme.accentHex}75`,
                          color: theme.accentHex,
                        }
                      : undefined
                  }
                  className={cn(
                    'rounded-full border px-3 py-1 text-[10.5px] font-extrabold tracking-wider uppercase transition-colors',
                    isWaveActive
                      ? 'bg-white shadow-2xs dark:bg-[#111E33] dark:!text-[#F5E08E]'
                      : 'border-[var(--border-default)] text-slate-500 dark:text-slate-300',
                  )}
                >
                  {pillar.tag}
                </span>
              </div>

              <h2
                style={{ transform: 'translateZ(16px)' }}
                className="text-h4 relative z-10 mt-5 font-bold text-[var(--text-heading)]"
              >
                {pillar.title}
              </h2>

              <p
                style={{ transform: 'translateZ(12px)' }}
                className="text-small relative z-10 mt-2 text-[var(--text-body)]"
              >
                {pillar.desc}
              </p>

              {/* Card 03 Mini Animated Route Track Accent at Bottom */}
              {idx === 2 && (
                <div
                  aria-hidden="true"
                  className="relative z-10 mt-4 h-1 w-full overflow-hidden rounded-full bg-[#D4AF37]/20"
                >
                  <motion.div
                    animate={
                      isWaveActive && !prefersReduced
                        ? { x: ['-100%', '140%'] }
                        : { x: '-100%' }
                    }
                    transition={{ duration: 1.35, ease: 'easeInOut' }}
                    style={{ backgroundColor: theme.accentHex }}
                    className="h-full w-1/2 rounded-full"
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

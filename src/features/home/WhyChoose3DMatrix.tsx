import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  FileCheck2,
  PackageCheck,
  ShieldCheck,
  Target,
  Wrench,
} from 'lucide-react';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

export interface WhyChoosePoint {
  title: string;
  description: string;
}

interface WhyChoose3DMatrixProps {
  points: readonly WhyChoosePoint[];
}

const MATRIX_THEMES = [
  { icon: Wrench, accent: '#1D4ED8', num: '01' },
  { icon: Clock, accent: '#D97706', num: '02' },
  { icon: PackageCheck, accent: '#047857', num: '03' },
  { icon: ShieldCheck, accent: '#0284C7', num: '04' },
  { icon: FileCheck2, accent: '#7C3AED', num: '05' },
  { icon: Target, accent: '#B45309', num: '06' },
] as const;

const MATRIX_CYCLE_MS = 1600;

/**
 * Unique 3x2 Counter-Crisscross Diagonal Matrix Animation for Why Choose Us:
 * Distinct from Coverflow, Relay, & 5-Stage Dome Wave: activates opposite
 * top/bottom diagonal pairs simultaneously across the 3x2 grid with 6 domain-specific
 * icon 3D micro-motions and interactive corner reticle tracer highlights.
 */
export function WhyChoose3DMatrix({ points }: WhyChoose3DMatrixProps) {
  const [step, setStep] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [tilt, setTilt] = useState<{ idx: number; rx: number; ry: number } | null>(
    null,
  );

  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  useEffect(() => {
    const node = gridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || hoveredIdx !== null || !isInView || points.length === 0) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setStep((prev) => (prev + 1) % 3);
    }, MATRIX_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, hoveredIdx, isInView, points.length]);

  const handleCardPointerMove = (idx: number, e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      idx,
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  // Counter-sweeping diagonal matrix pairs:
  // Step 0 -> Top-Left (0) + Bottom-Right (5)
  // Step 1 -> Top-Center (1) + Bottom-Center (4)
  // Step 2 -> Top-Right (2) + Bottom-Left (3)
  const topActive = step;
  const bottomActive = 5 - step;

  return (
    <div
      ref={gridRef}
      data-why-choose-matrix="true"
      onMouseLeave={() => {
        setHoveredIdx(null);
        setTilt(null);
      }}
      style={{ perspective: '1400px' }}
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
    >
      {points.map((point, idx) => {
        const meta = MATRIX_THEMES[idx % MATRIX_THEMES.length];
        const Icon = meta.icon;
        const labelNum = String(idx + 1).padStart(2, '0');

        const isCrisscrossActive =
          hoveredIdx !== null
            ? hoveredIdx === idx
            : idx === topActive || idx === bottomActive;

        const isTopRow = idx < 3;
        const pointerTilt = tilt?.idx === idx ? tilt : null;
        const defaultTiltX = isCrisscrossActive ? (isTopRow ? 3 : -3) : 0;
        const defaultTiltY = isCrisscrossActive ? (isTopRow ? 3 : -3) : 0;

        return (
          <motion.div
            key={point.title}
            onMouseEnter={() => setHoveredIdx(idx)}
            onClick={() => setHoveredIdx(idx)}
            onPointerMove={(e) => handleCardPointerMove(idx, e)}
            onPointerLeave={() => setTilt(null)}
            animate={
              prefersReduced
                ? undefined
                : {
                    y: isCrisscrossActive ? (isTopRow ? -6 : 6) : 0,
                    scale: isCrisscrossActive ? 1.02 : 0.99,
                    rotateX: pointerTilt ? pointerTilt.rx : defaultTiltX,
                    rotateY: pointerTilt ? pointerTilt.ry : defaultTiltY,
                  }
            }
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformStyle: 'preserve-3d',
              borderColor: isCrisscrossActive ? meta.accent : undefined,
            }}
            className={cn(
              'group relative flex h-full cursor-pointer items-start gap-3.5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 transition-shadow duration-300',
              isCrisscrossActive
                ? 'shadow-[0_18px_40px_-14px_rgba(24,43,73,0.2)] ring-1 ring-[#D4AF37]/45'
                : 'shadow-xs hover:border-[#D4AF37]',
            )}
          >
            {/* Dynamic Corner Tracer L-Brackets Appearing on Diagonal Pulse */}
            <motion.span
              aria-hidden="true"
              animate={{
                opacity: isCrisscrossActive ? 1 : 0.2,
                scale: isCrisscrossActive ? 1 : 0.75,
              }}
              transition={{ duration: 0.32 }}
              style={{ borderColor: meta.accent }}
              className="pointer-events-none absolute top-2 right-2 h-3.5 w-3.5 rounded-tr-sm border-t-2 border-r-2"
            />
            <motion.span
              aria-hidden="true"
              animate={{
                opacity: isCrisscrossActive ? 1 : 0.2,
                scale: isCrisscrossActive ? 1 : 0.75,
              }}
              transition={{ duration: 0.32 }}
              style={{ borderColor: '#D4AF37' }}
              className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 rounded-bl-sm border-b-2 border-l-2"
            />

            {/* Bottom Index Watermark */}
            <span
              aria-hidden="true"
              style={{
                color: isCrisscrossActive ? `${meta.accent}18` : 'rgba(24,43,73,0.04)',
              }}
              className="pointer-events-none absolute right-3.5 bottom-1.5 font-black text-[44px] leading-none tracking-tighter select-none dark:text-white/[0.04]"
            >
              {labelNum}
            </span>

            {/* 6 Unique Per-Card Icon Motions */}
            <span
              style={
                isCrisscrossActive
                  ? { backgroundColor: meta.accent, color: '#FFFFFF' }
                  : undefined
              }
              className="relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#182B49] text-[#F5E08E] shadow-2xs transition-colors duration-300"
            >
              {idx % 6 === 0 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { rotateZ: [0, -20, 14, 0] } : { rotateZ: 0 }}
                  transition={{ duration: 0.65 }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
              {idx % 6 === 1 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { rotate: [0, 360] } : { rotate: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
              {idx % 6 === 2 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { y: [0, -4, 0], scale: [1, 1.18, 1] } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.65 }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
              {idx % 6 === 3 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { rotateY: [0, 360] } : { rotateY: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
              {idx % 6 === 4 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { rotateX: [0, 26, 0], scale: [1, 1.14, 1] } : { rotateX: 0, scale: 1 }}
                  transition={{ duration: 0.65 }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
              {idx % 6 === 5 && (
                <motion.div
                  animate={isCrisscrossActive && !prefersReduced ? { scale: [1, 1.24, 1] } : { scale: 1 }}
                  transition={{ duration: 0.65 }}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </motion.div>
              )}
            </span>

            <div style={{ transform: 'translateZ(14px)' }} className="relative z-10 pr-2">
              <h3 className="text-body font-semibold text-[var(--text-heading)]">
                {point.title}
              </h3>
              <p className="text-small mt-1.5 text-[var(--text-body)]">
                {point.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

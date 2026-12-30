import { type PointerEvent, useState } from 'react';
import {
  motion,
  type TargetAndTransition,
  type Transition,
  useReducedMotion,
} from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { type ServiceThemeConfig } from '@/constants/serviceThemes';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

interface Deliverable3DSpec {
  animId: string;
  label: string;
  getPose: (idx: number) => {
    initial: TargetAndTransition;
    animate: TargetAndTransition;
    hover: TargetAndTransition;
    transition: Transition;
    origin?: string;
  };
}

const DEFAULT_DELIVERABLE_3D: Deliverable3DSpec = {
  animId: 'default-rise-3d',
  label: '3D Structural Card Motion',
  getPose: (idx) => ({
    initial: { opacity: 0, y: 24, rotateX: 18, scale: 0.94 },
    animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
    hover: { y: -6, rotateY: idx % 2 === 0 ? 5 : -5, scale: 1.02 },
    transition: { duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const DELIVERABLE_3D_MAP: Record<string, Deliverable3DSpec> = {
  'electricals-electronics': {
    animId: 'circuit-snap-3d',
    label: 'Voltage Bevel Snap 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        rotateY: idx % 2 === 0 ? 32 : -32,
        rotateX: 16,
        scale: 0.9,
      },
      animate: { opacity: 1, rotateY: 0, rotateX: 0, scale: 1 },
      hover: {
        y: -7,
        rotateY: idx === 0 ? 7 : idx === 2 ? -7 : 0,
        rotateX: -6,
        scale: 1.025,
      },
      transition: {
        type: 'spring',
        stiffness: 230,
        damping: 20,
        delay: idx * 0.085,
      },
    }),
  },
  plumbing: {
    animId: 'fluid-tilt-wave',
    label: 'Hydro Cascade Wave 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        y: -26,
        rotateX: 28,
        rotateZ: idx % 2 === 0 ? -3 : 3,
      },
      animate: { opacity: 1, y: 0, rotateX: 0, rotateZ: 0 },
      hover: {
        y: -6,
        rotateX: 7,
        rotateY: idx === 0 ? -7 : idx === 2 ? 7 : 0,
        scale: 1.02,
      },
      transition: {
        type: 'spring',
        stiffness: 185,
        damping: 18,
        delay: idx * 0.1,
      },
    }),
  },
  carpentry: {
    animId: 'timber-hinge-swing',
    label: 'Architectural Door Hinge 3D',
    getPose: (idx) => ({
      origin: 'left center',
      initial: { opacity: 0, rotateY: -42, x: -18, scale: 0.94 },
      animate: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
      hover: { y: -5, rotateY: 8, scale: 1.02 },
      transition: { duration: 0.52, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] },
    }),
  },
  painting: {
    animId: 'palette-fan-unfold',
    label: 'Chromatic Fan Deck 3D',
    getPose: (idx) => {
      const fanRot = idx === 0 ? -6 : idx === 2 ? 6 : 0;
      return {
        origin: 'bottom center',
        initial: {
          opacity: 0,
          rotateZ: fanRot,
          rotateY: idx === 0 ? -24 : 24,
          scale: 0.88,
        },
        animate: { opacity: 1, rotateZ: 0, rotateY: 0, scale: 1 },
        hover: { y: -7, rotateZ: idx === 0 ? -1.8 : idx === 2 ? 1.8 : 0, scale: 1.03 },
        transition: {
          type: 'spring',
          stiffness: 205,
          damping: 18,
          delay: idx * 0.08,
        },
      };
    },
  },
  welding: {
    animId: 'steel-weld-press',
    label: 'Forge Impact Press 3D',
    getPose: (idx) => ({
      initial: { opacity: 0, scale: 1.12, rotateX: -26, y: -14 },
      animate: { opacity: 1, scale: 1, rotateX: 0, y: 0 },
      hover: { y: -5, rotateX: -8, scale: 1.025 },
      transition: {
        type: 'spring',
        stiffness: 270,
        damping: 21,
        delay: idx * 0.07,
      },
    }),
  },
  fabrication: {
    animId: 'truss-ortho-lock',
    label: 'CNC Isometric Lock 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        x: idx === 0 ? -28 : idx === 2 ? 28 : 0,
        y: 22,
        rotateY: idx === 0 ? -28 : idx === 2 ? 28 : 0,
        rotateX: 20,
      },
      animate: { opacity: 1, x: 0, y: 0, rotateY: 0, rotateX: 0 },
      hover: { y: -7, rotateX: 7, rotateY: idx % 2 === 0 ? -6 : 6, scale: 1.02 },
      transition: { duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] },
    }),
  },
  civil: {
    animId: 'pillar-slab-rise',
    label: 'Structural Elevation Slab 3D',
    getPose: (idx) => ({
      origin: 'bottom center',
      initial: { opacity: 0, y: 36, rotateX: 32, scale: 0.92 },
      animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
      hover: { y: -8, rotateX: -6, scale: 1.025 },
      transition: {
        duration: 0.54,
        delay: (2 - idx) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  },
  'toughened-glass': {
    animId: 'prism-facet-tilt',
    label: 'Architectural Glass Swivel 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        rotateY: idx % 2 === 0 ? 40 : -40,
        rotateX: -14,
        scale: 0.9,
      },
      animate: { opacity: 1, rotateY: 0, rotateX: 0, scale: 1 },
      hover: { y: -6, rotateY: idx % 2 === 0 ? -9 : 9, rotateX: 5, scale: 1.03 },
      transition: { duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
  },
  'vinyl-film': {
    animId: 'film-peel-drape',
    label: 'Precision Film Peel 3D',
    getPose: (idx) => ({
      origin: 'top center',
      initial: { opacity: 0, rotateX: -52, scaleY: 0.84, y: -12 },
      animate: { opacity: 1, rotateX: 0, scaleY: 1, y: 0 },
      hover: { y: -5, rotateX: 8, scale: 1.02 },
      transition: { duration: 0.48, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] },
    }),
  },
  'carpet-chair-shampooing': {
    animId: 'vortex-plush-lift',
    label: 'Cushion Vortex Lift 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        rotateZ: idx === 0 ? -6 : idx === 2 ? 6 : 0,
        rotateY: idx % 2 === 0 ? -24 : 24,
        y: 22,
      },
      animate: { opacity: 1, rotateZ: 0, rotateY: 0, y: 0 },
      hover: {
        y: -7,
        rotateZ: idx === 0 ? -1.5 : idx === 2 ? 1.5 : 0,
        scale: 1.025,
      },
      transition: {
        type: 'spring',
        stiffness: 195,
        damping: 18,
        delay: idx * 0.08,
      },
    }),
  },
  'tiles-marble-work': {
    animId: 'ashlar-stone-drop',
    label: 'Marble Mosaic Flip 3D',
    getPose: (idx) => ({
      initial:
        idx === 1
          ? { opacity: 0, rotateX: 50, scale: 0.88 }
          : { opacity: 0, rotateY: idx === 0 ? 48 : -48, scale: 0.88 },
      animate: { opacity: 1, rotateX: 0, rotateY: 0, scale: 1 },
      hover: {
        y: -6,
        rotateX: idx === 1 ? -8 : 0,
        rotateY: idx === 0 ? 8 : idx === 2 ? -8 : 0,
        scale: 1.025,
      },
      transition: {
        type: 'spring',
        stiffness: 220,
        damping: 20,
        delay: idx === 1 ? 0.04 : 0.12,
      },
    }),
  },
  'urinal-water-tap-sensor-amc': {
    animId: 'sensor-aura-converge',
    label: 'Sensor Beacon Triangulation 3D',
    getPose: (idx) => ({
      initial: {
        opacity: 0,
        x: idx === 0 ? -24 : idx === 2 ? 24 : 0,
        rotateY: idx === 0 ? 32 : idx === 2 ? -32 : 0,
        scale: 0.86,
      },
      animate: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
      hover: {
        y: -7,
        rotateY: idx === 0 ? -8 : idx === 2 ? 8 : 0,
        scale: 1.03,
      },
      transition: {
        type: 'spring',
        stiffness: 210,
        damping: 18,
        delay: idx === 1 ? 0.03 : 0.11,
      },
    }),
  },
};

interface ServiceDeliverables3DProps {
  serviceId: string;
  deliverables: readonly string[];
  theme: ServiceThemeConfig;
  ServiceIcon: LucideIcon;
}

export function ServiceDeliverables3D({
  serviceId,
  deliverables,
  theme,
  ServiceIcon,
}: ServiceDeliverables3DProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;
  const spec = DELIVERABLE_3D_MAP[serviceId] ?? DEFAULT_DELIVERABLE_3D;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pointerTilt, setPointerTilt] = useState<{
    idx: number;
    rx: number;
    ry: number;
  } | null>(null);

  const handlePointerMove = (
    idx: number,
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setPointerTilt({
      idx,
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
    });
  };

  return (
    <div
      data-deliverables-3d={spec.animId}
      style={{ perspective: 1300 }}
      className="grid grid-cols-1 gap-5 md:grid-cols-3"
    >
      {deliverables.map((item, idx) => {
        const pose = spec.getPose(idx);
        const isHovered = hoveredIdx === idx;
        const activeTilt = pointerTilt?.idx === idx ? pointerTilt : null;

        return (
          <motion.div
            key={item}
            initial={prefersReduced ? false : pose.initial}
            whileInView={prefersReduced ? undefined : pose.animate}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={prefersReduced ? undefined : pose.hover}
            transition={pose.transition}
            onPointerEnter={() => setHoveredIdx(idx)}
            onPointerMove={(e) => handlePointerMove(idx, e)}
            onPointerLeave={() => {
              setHoveredIdx(null);
              setPointerTilt(null);
            }}
            style={{
              transformOrigin: pose.origin ?? 'center center',
              transformStyle: 'preserve-3d',
              boxShadow: isHovered
                ? `0 22px 46px -14px rgba(17,30,51,0.22), 0 0 0 1px ${theme.ringColor}`
                : undefined,
            }}
            className={cn(
              'group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border p-6 shadow-[var(--eg-shadow-card)] transition-shadow duration-300',
              theme.cardSurfaceClass,
            )}
          >
            {/* Architectural Trade Pattern Background Overlay */}
            <div
              aria-hidden="true"
              style={{
                backgroundImage: theme.patternStyle,
                backgroundSize: '20px 20px',
              }}
              className="pointer-events-none absolute inset-0 opacity-75"
            />

            {/* Top Service Accent Glow Ribbon */}
            <div
              aria-hidden="true"
              style={{
                background: `linear-gradient(90deg, ${theme.accentHex} 0%, #D4AF37 55%, transparent 100%)`,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px]"
            />

            {/* Giant Faint Index Watermark */}
            <span
              aria-hidden="true"
              style={{ color: theme.accentHex }}
              className="pointer-events-none absolute -right-2 -bottom-5 font-[var(--font-heading)] text-[88px] leading-none font-black opacity-[0.065] transition-transform duration-500 select-none group-hover:scale-110"
            >
              0{idx + 1}
            </span>

            {/* Pointer-Responsive Inner 3D Depth Plane */}
            <div
              style={{
                transform: activeTilt
                  ? `rotateX(${activeTilt.rx}deg) rotateY(${activeTilt.ry}deg) translateZ(12px)`
                  : 'translateZ(6px)',
                transition: activeTilt
                  ? 'transform 80ms ease-out'
                  : 'transform 320ms cubic-bezier(0.22,1,0.36,1)',
              }}
              className="relative z-10"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-xl border shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6',
                    theme.badgeSurfaceClass,
                  )}
                >
                  <ServiceIcon
                    style={{ color: theme.accentHex }}
                    className="h-4.5 w-4.5"
                    aria-hidden="true"
                  />
                </span>

                <span className="font-[var(--font-heading)] text-base font-black tracking-tight text-[#182B49] dark:text-[#F5E08E]">
                  0{idx + 1}
                </span>
              </div>

              <p className="text-body mt-4 font-semibold leading-relaxed text-[var(--text-heading)]">
                {item}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

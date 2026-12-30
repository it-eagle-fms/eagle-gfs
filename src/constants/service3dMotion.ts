import type { TargetAndTransition, Transition } from 'framer-motion';

export interface Tile3DPose {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  hover: TargetAndTransition;
  transition: Transition;
  origin?: string;
}

export interface Service3DMotionPreset {
  id: string;
  getTilePose: (tileIndex: number) => Tile3DPose;
}

const DEFAULT_PRESET: Service3DMotionPreset = {
  id: 'spatial-rise',
  getTilePose: (idx) => ({
    initial: { opacity: 0, rotateX: 20, y: 18, scale: 0.94 },
    animate: { opacity: 1, rotateX: 0, y: 0, scale: 1 },
    hover: { scale: 1.045, rotateY: idx % 2 === 0 ? 5 : -5, y: -3 },
    transition: { duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * 12 distinct GPU-accelerated 3D spatial animations — one unique choreography
 * per service category for the 2x2 showcase tiles inside ServicePhotoShowcaseRows.
 */
export const SERVICE_3D_MOTION_MAP: Record<string, Service3DMotionPreset> = {
  'electricals-electronics': {
    id: 'voltage-prism',
    getTilePose: (idx) => {
      const sign = idx % 2 === 0 ? 1 : -1;
      const rowSign = idx < 2 ? -1 : 1;
      return {
        initial: {
          opacity: 0,
          rotateY: 36 * sign,
          rotateX: 16 * rowSign,
          scale: 0.88,
        },
        animate: {
          opacity: 1,
          rotateY: 2.5 * sign,
          rotateX: 0,
          scale: 1,
        },
        hover: {
          scale: 1.06,
          rotateY: 10 * sign,
          rotateX: -6 * rowSign,
          y: -4,
        },
        transition: {
          type: 'spring',
          stiffness: 240,
          damping: 20,
          delay: idx * 0.075,
        },
      };
    },
  },

  plumbing: {
    id: 'hydro-wave',
    getTilePose: (idx) => {
      const diagDelay = (idx % 2 + Math.floor(idx / 2)) * 0.095;
      return {
        initial: {
          opacity: 0,
          rotateX: 30,
          rotateZ: idx % 2 === 0 ? -4 : 4,
          y: -18,
          scale: 0.92,
        },
        animate: {
          opacity: 1,
          rotateX: 0,
          rotateZ: 0,
          y: 0,
          scale: 1,
        },
        hover: {
          scale: 1.05,
          rotateX: 7,
          rotateY: idx % 2 === 0 ? -7 : 7,
          y: -4,
        },
        transition: {
          type: 'spring',
          stiffness: 185,
          damping: 18,
          delay: diagDelay,
        },
      };
    },
  },

  carpentry: {
    id: 'dovetail-interlock',
    getTilePose: (idx) => {
      const isLeft = idx % 2 === 0;
      return {
        origin: isLeft ? 'left center' : 'right center',
        initial: {
          opacity: 0,
          x: isLeft ? -28 : 28,
          rotateY: isLeft ? -38 : 38,
          scale: 0.94,
        },
        animate: {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
        },
        hover: {
          scale: 1.045,
          rotateY: isLeft ? 8 : -8,
          x: isLeft ? -2 : 2,
        },
        transition: {
          duration: 0.52,
          delay: Math.floor(idx / 2) * 0.1 + (isLeft ? 0 : 0.05),
          ease: [0.22, 1, 0.36, 1],
        },
      };
    },
  },

  painting: {
    id: 'chromatic-swatch',
    getTilePose: (idx) => {
      const zTilt = [-7, 7, -5, 5][idx] ?? 4;
      const origins = ['bottom right', 'bottom left', 'top right', 'top left'];
      return {
        origin: origins[idx] ?? 'center center',
        initial: {
          opacity: 0,
          rotateZ: zTilt,
          rotateY: idx % 2 === 0 ? -24 : 24,
          scale: 0.85,
        },
        animate: {
          opacity: 1,
          rotateZ: 0,
          rotateY: 0,
          scale: 1,
        },
        hover: {
          scale: 1.06,
          rotateZ: idx % 2 === 0 ? -2.5 : 2.5,
          y: -5,
        },
        transition: {
          type: 'spring',
          stiffness: 200,
          damping: 19,
          delay: idx * 0.08,
        },
      };
    },
  },

  welding: {
    id: 'forge-stamp',
    getTilePose: (idx) => ({
      initial: {
        opacity: 0,
        scale: 1.18,
        rotateX: -28,
        y: -14,
      },
      animate: {
        opacity: 1,
        scale: 1,
        rotateX: 0,
        y: 0,
      },
      hover: {
        scale: 1.055,
        rotateX: -8,
        rotateY: idx % 2 === 0 ? 6 : -6,
        y: -3,
      },
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 21,
        delay: idx * 0.065,
      },
    }),
  },

  fabrication: {
    id: 'cnc-isometric',
    getTilePose: (idx) => ({
      initial: {
        opacity: 0,
        rotateX: 26,
        rotateY: idx % 2 === 0 ? -26 : 26,
        y: 16,
        scale: 0.88,
      },
      animate: {
        opacity: 1,
        rotateX: 0,
        rotateY: 0,
        y: 0,
        scale: 1,
      },
      hover: {
        scale: 1.05,
        rotateX: 8,
        rotateY: idx % 2 === 0 ? -8 : 8,
        y: -5,
      },
      transition: {
        duration: 0.48,
        delay: idx * 0.07,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  civil: {
    id: 'terrace-rise',
    getTilePose: (idx) => {
      const bottomFirstDelay = (idx < 2 ? 2 : 0) * 0.07 + (idx % 2) * 0.06;
      return {
        origin: 'bottom center',
        initial: {
          opacity: 0,
          y: 34,
          rotateX: 34,
          scale: 0.92,
        },
        animate: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
        },
        hover: {
          scale: 1.05,
          rotateX: -6,
          y: -5,
        },
        transition: {
          duration: 0.54,
          delay: bottomFirstDelay,
          ease: [0.22, 1, 0.36, 1],
        },
      };
    },
  },

  'toughened-glass': {
    id: 'crystal-refraction',
    getTilePose: (idx) => {
      const sign = idx === 0 || idx === 3 ? 1 : -1;
      return {
        initial: {
          opacity: 0,
          rotateY: 42 * sign,
          rotateX: -14 * sign,
          scale: 0.9,
        },
        animate: {
          opacity: 1,
          rotateY: 2 * sign,
          rotateX: 0,
          scale: 1,
        },
        hover: {
          scale: 1.06,
          rotateY: -10 * sign,
          rotateX: 6 * sign,
          y: -4,
        },
        transition: {
          duration: 0.5,
          delay: idx * 0.07,
          ease: [0.22, 1, 0.36, 1],
        },
      };
    },
  },

  'vinyl-film': {
    id: 'vinyl-unroll',
    getTilePose: (idx) => ({
      origin: 'top center',
      initial: {
        opacity: 0,
        rotateX: -48,
        scaleY: 0.82,
        y: -10,
      },
      animate: {
        opacity: 1,
        rotateX: 0,
        scaleY: 1,
        y: 0,
      },
      hover: {
        scale: 1.045,
        rotateX: 9,
        rotateY: idx % 2 === 0 ? 5 : -5,
      },
      transition: {
        duration: 0.46,
        delay: Math.floor(idx / 2) * 0.11 + (idx % 2) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  },

  'carpet-chair-shampooing': {
    id: 'turbine-orbit',
    getTilePose: (idx) => {
      const dx = idx % 2 === 0 ? -22 : 22;
      const dy = idx < 2 ? -18 : 18;
      const spin = idx === 0 || idx === 3 ? -10 : 10;
      return {
        initial: {
          opacity: 0,
          x: dx,
          y: dy,
          rotateZ: spin,
          rotateY: idx % 2 === 0 ? -24 : 24,
          scale: 0.86,
        },
        animate: {
          opacity: 1,
          x: 0,
          y: 0,
          rotateZ: 0,
          rotateY: 0,
          scale: 1,
        },
        hover: {
          scale: 1.055,
          rotateZ: idx % 2 === 0 ? -2 : 2,
          rotateX: idx < 2 ? 7 : -7,
          y: -4,
        },
        transition: {
          type: 'spring',
          stiffness: 195,
          damping: 18,
          delay: idx * 0.075,
        },
      };
    },
  },

  'tiles-marble-work': {
    id: 'mosaic-flip',
    getTilePose: (idx) => {
      const isPrimaryDiag = idx === 0 || idx === 3;
      return {
        initial: isPrimaryDiag
          ? { opacity: 0, rotateX: 52, scale: 0.88 }
          : { opacity: 0, rotateY: -52, scale: 0.88 },
        animate: {
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        },
        hover: isPrimaryDiag
          ? { scale: 1.05, rotateX: -9, y: -4 }
          : { scale: 1.05, rotateY: 9, y: -4 },
        transition: {
          type: 'spring',
          stiffness: 225,
          damping: 20,
          delay: isPrimaryDiag ? 0.04 : 0.13,
        },
      };
    },
  },

  'urinal-water-tap-sensor-amc': {
    id: 'radar-sweep',
    getTilePose: (idx) => {
      const isOuterPair = idx === 0 || idx === 3;
      return {
        initial: {
          opacity: 0,
          scale: 0.8,
          rotateY: idx % 2 === 0 ? 32 : -32,
          rotateZ: isOuterPair ? -4 : 4,
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          rotateZ: 0,
        },
        hover: {
          scale: 1.06,
          rotateY: idx % 2 === 0 ? -9 : 9,
          rotateX: idx < 2 ? 6 : -6,
          y: -4,
        },
        transition: {
          type: 'spring',
          stiffness: 210,
          damping: 18,
          delay: isOuterPair ? 0.04 : 0.12,
        },
      };
    },
  },
};

export function getService3DMotion(serviceId: string): Service3DMotionPreset {
  return SERVICE_3D_MOTION_MAP[serviceId] ?? DEFAULT_PRESET;
}

import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Lightweight GPU-accelerated 3D cursor-perspective container with subtle metallic
 * gold spotlight sheen. Disables tilt cleanly on touch devices or reduced motion.
 */
export function Tilt3DCard({ children, className, maxTilt = 7 }: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 240, damping: 22 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * maxTilt * 2);
    tiltY.set((px - 0.5) * maxTilt * 2);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        !enable3D
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
      }
      whileHover={!enable3D ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={cn('relative h-full will-change-transform', className)}
    >
      {children}
      {enable3D && (
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(245, 224, 142, 0.16), transparent 72%)`,
          }}
          className={cn(
            'pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300',
            spotlight.active ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </motion.div>
  );
}

import { type MouseEvent, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useSiteContent } from '@/store/siteContentContext';

interface Facility3DCampusCardProps {
  photoSrc?: string;
  photoAlt?: string;
}

/**
 * Interactive 3D perspective architectural facility campus showcase card.
 * Responds to pointer movement on fine-pointer hover devices and disables
 * tilt automatically on touch screens or when reduced-motion is enabled.
 */
export function Facility3DCampusCard({
  photoSrc,
  photoAlt = 'Eagle GFS — Global Facility Solution Pvt. Ltd. commercial building and AMC facility campus',
}: Facility3DCampusCardProps = {}) {
  const { content } = useSiteContent();
  const activePhotoSrc = photoSrc ?? content.photos.coverageCampus;
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 11);
    tiltY.set((px - 0.5) * 11);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1100px' }}
      className="relative w-full"
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
        }
        className="group relative h-[290px] w-full overflow-hidden rounded-[var(--radius-xl)] border-2 border-[#D4AF37]/55 bg-[#0B1628] shadow-[0_24px_56px_rgba(0,0,0,0.45),0_0_28px_rgba(212,175,55,0.16)] sm:h-[340px]"
      >
        <motion.img
          key={activePhotoSrc}
          src={activePhotoSrc}
          alt={photoAlt}
          width={960}
          height={640}
          loading="lazy"
          decoding="async"
          initial={prefersReduced ? false : { opacity: 0.72 }}
          animate={
            prefersReduced
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  scale: [1.02, 1.07, 1.02],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  opacity: { duration: 0.35, ease: 'easeOut' },
                  scale: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="h-full w-full object-cover object-center transition-transform duration-700 will-change-transform group-hover:scale-108"
        />

        {/* Cursor Metallic Gold Glow */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(245, 224, 142, 0.24), transparent 70%)`,
          }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            spotlight.active ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Diagonal Gold Shimmer Sweep */}
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-130%', '220%'] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatDelay: 3,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(245,224,142,0.18),transparent)]"
          />
        )}
      </motion.div>
    </div>
  );
}

import { type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import aboutBoardroomEagleImg from '@/assets/images/about-boardroom-eagle.webp';

const springTiltConfig = { stiffness: 190, damping: 24, mass: 0.55 };

/**
 * Locked Light-Framed & Brushed Gold Executive Boardroom Photograph Card
 * for the About page, showcasing only the Eagle GFS leadership boardroom scene
 * with subtle 3D pointer tilt and metallic gold spotlight without switching photos.
 */
export function AboutBoardroomShowcase() {
  const prefersReduced = Boolean(useReducedMotion());

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, springTiltConfig);
  const smoothRotateY = useSpring(rotateY, springTiltConfig);
  const smoothPointerX = useSpring(pointerX, { stiffness: 220, damping: 28 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 220, damping: 28 });

  const spotlightBackground = useMotionTemplate`radial-gradient(480px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(245, 224, 142, 0.2), rgba(212, 175, 55, 0.06) 42%, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    rotateY.set((relX - 0.5) * 2.4);
    rotateX.set((0.5 - relY) * 1.8);
    pointerX.set(relX * 100);
    pointerY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  };

  return (
    <motion.div
      data-about-operations-gallery="true"
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1400 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mt-8"
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
              }
        }
        className="group relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-2xl)] border-2 border-[#D4AF37]/75 bg-[#182B49] shadow-[0_26px_64px_rgba(17,30,51,0.22)] md:aspect-[21/9]"
      >
        {/* Top brushed gold border */}
        <div className="eg-gold-bar absolute inset-x-0 top-0 z-20" aria-hidden="true" />

        <img
          src={aboutBoardroomEagleImg}
          alt="Eagle GFS leadership and facility operations boardroom team reviewing company growth"
          width={1440}
          height={810}
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Subtle perimeter vignette keeping faces bright and sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,30,51,0.12)_0%,transparent_24%,transparent_78%,rgba(17,30,51,0.34)_100%)]"
        />

        {/* Cursor-tracked metallic gold spotlight glow */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

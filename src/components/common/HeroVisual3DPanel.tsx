import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  Building2,
  CalendarCheck,
  Clock,
  Package,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import aboutHeroHqCampusImg from '@/assets/images/about-hero-hq-campus.jpg';
import aboutHeroOpsLoungeImg from '@/assets/images/about-hero-ops-lounge.jpg';
import aboutMaterialDispatchImg from '@/assets/images/about-material-dispatch.webp';
import aboutTeamInspectionImg from '@/assets/images/about-team-inspection.webp';
import electricianHeroImg from '@/assets/images/electrician-hero.webp';
import facility3dCampusImg from '@/assets/images/facility-3d-campus.webp';
import productSwitchgearImg from '@/assets/images/product-switchgear-testers.webp';
import { siteConfig } from '@/constants/siteConfig';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useSiteContent } from '@/store/siteContentContext';

export type Hero3DVariant = 'about' | 'services' | 'products' | 'contact';

const VARIANT_CONTENT = {
  about: {
    topChip: 'Est. 2018 · Bengaluru HQ',
    centerLabel: 'Eagle GFS',
    bottomBadge: 'Global Facility Solution Pvt. Ltd.',
    accentColor: '#D4AF37',
    glowTint: 'rgba(212, 175, 55, 0.25)',
    photos: [
      { src: aboutHeroHqCampusImg, alt: 'Eagle GFS modern Bengaluru glass corporate headquarters campus at golden hour' },
      { src: aboutHeroOpsLoungeImg, alt: 'Indian corporate facility governance managers reviewing campus operations dashboard' },
    ],
    cards: [
      { icon: Building2, title: '20+ Cities', sub: 'Operations Footprint' },
      { icon: ShieldCheck, title: 'Verified Crews', sub: 'Safety & Discipline' },
    ],
  },
  services: {
    topChip: '12 In-House Trades',
    centerLabel: 'Facility Care',
    bottomBadge: 'AMC & Breakdown Support',
    accentColor: '#60A5FA',
    glowTint: 'rgba(59, 130, 246, 0.26)',
    photos: [
      { src: aboutTeamInspectionImg, alt: 'Eagle GFS multi-trade facility inspection' },
      { src: electricianHeroImg, alt: 'Trained technician servicing commercial systems' },
    ],
    cards: [
      { icon: Wrench, title: 'MEP & Interiors', sub: 'Electrical to Carpentry' },
      { icon: CalendarCheck, title: 'Planned Visits', sub: 'Minimal Shift Impact' },
    ],
  },
  products: {
    topChip: '11 Supply Categories',
    centerLabel: 'Bulk Supply',
    bottomBadge: 'Eagle GFS Supply Desk',
    accentColor: '#34D399',
    glowTint: 'rgba(16, 185, 129, 0.26)',
    photos: [
      { src: aboutMaterialDispatchImg, alt: 'Consolidated bulk commercial material dispatch' },
      { src: productSwitchgearImg, alt: 'Commercial electrical and hardware inventory' },
    ],
    cards: [
      { icon: Package, title: 'Consolidated Stock', sub: 'Spares to Consumables' },
      { icon: Truck, title: 'Scheduled Dispatch', sub: 'Reliable Replenishment' },
    ],
  },
  contact: {
    topChip: 'Wilson Garden Desk',
    centerLabel: 'Direct Support',
    bottomBadge: 'Free Site Inspections',
    accentColor: '#38BDF8',
    glowTint: 'rgba(56, 189, 248, 0.26)',
    photos: [
      { src: facility3dCampusImg, alt: 'Commercial facility campus supported from Bengaluru HQ' },
      { src: aboutTeamInspectionImg, alt: 'Eagle GFS site inspection coordinator team' },
    ],
    cards: [
      { icon: Phone, title: siteConfig.phone, sub: 'Coordinator Desk' },
      { icon: Clock, title: 'Mon–Sat · 9:30 AM – 6:30 PM', sub: 'Prompt Site Visits' },
    ],
  },
} as const;

interface HeroVisual3DPanelProps {
  variant: Hero3DVariant;
}

/**
 * Interactive 3D Hero Stage with 4 DISTINCT, NON-REPEATED 3D animations tailored
 * to each page:
 * - about: 3D Multi-Axis Tilted Gyroscope Orbit Rings
 * - services: Rotating Octagonal Architectural CAD Frame & Trade Sweep
 * - products: Isometric 3D Rotating Vault Diamonds & Stock-to-Dispatch Relay
 * - contact: Expanding Live Sonar Dispatch Beacons & Active Pulse
 */
export function HeroVisual3DPanel({ variant }: HeroVisual3DPanelProps) {
  const { content } = useSiteContent();
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;
  const stageRef = useRef<HTMLDivElement>(null);

  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });
  const [photoIdx, setPhotoIdx] = useState(0);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [isInView, setIsInView] = useState(true);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 200, damping: 22 });

  const cfg = VARIANT_CONTENT[variant];
  const customPhotos = content.photos.heroPanelPhotos[variant];
  const panelPhotos = cfg.photos.map((photo, idx) => {
    const customSrc = customPhotos?.[idx];
    return {
      src:
        customSrc && (variant !== 'about' || customSrc.startsWith('data:'))
          ? customSrc
          : photo.src,
      alt: photo.alt,
    };
  });
  const activePhoto = panelPhotos[photoIdx % panelPhotos.length];

  useEffect(() => {
    setPhotoIdx(0);
    setActiveCardIdx(0);
  }, [variant]);

  useEffect(() => {
    const node = stageRef.current;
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
    if (prefersReduced || !isInView) return undefined;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setPhotoIdx((prev) => (prev + 1) % panelPhotos.length);
      setActiveCardIdx((prev) => (prev + 1) % 2);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [prefersReduced, isInView, panelPhotos.length]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 14);
    tiltY.set((px - 0.5) * 14);
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={stageRef}
      data-hero-3d-variant={variant}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className="relative w-full"
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="relative flex min-h-[305px] flex-col items-center justify-between overflow-hidden rounded-[var(--radius-2xl)] border-2 border-[#D4AF37]/60 bg-[#081326] p-5 text-white shadow-[0_26px_60px_rgba(10,20,38,0.28),0_0_32px_rgba(212,175,55,0.14)] sm:min-h-[335px] sm:p-6"
      >
        {/* Crossfading 3D Perspective Backdrop Photos */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={1280}
              height={853}
              decoding="async"
              initial={
                prefersReduced
                  ? { opacity: 0.55 }
                  : variant === 'products'
                    ? { opacity: 0, scale: 1.07, x: 16 }
                    : variant === 'services'
                      ? { opacity: 0, scale: 1.06, rotate: 0.8 }
                      : { opacity: 0, scale: 1.06 }
              }
              animate={{ opacity: 0.82, scale: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(8,19,38,0.58)_0%,rgba(14,30,56,0.28)_48%,rgba(8,19,38,0.82)_100%)]" />
        </div>

        {/* Top Accent Strip */}
        <div className="eg-gold-bar absolute inset-x-0 top-0 z-10" aria-hidden="true" />

        {/* Cursor Radial Reflection */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, ${cfg.glowTint}, transparent 72%)`,
          }}
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
            glow.active ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Variant-Specific 3D Centerpiece Geometry (4 Distinct Geometries, Zero Repetition) */}
        <div
          aria-hidden="true"
          style={{ perspective: '900px' }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          {/* ABOUT: Dual 3D Tilted Gyroscope Orbit Rings */}
          {variant === 'about' && !prefersReduced && (
            <>
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(62deg) rotateY(-22deg)' }}
                className="absolute h-56 w-56 rounded-full border border-[#D4AF37]/55 sm:h-64 sm:w-64"
              >
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#F5E08E] shadow-[0_0_10px_#F5E08E]" />
              </motion.div>
              <motion.div
                animate={{ rotateZ: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(62deg) rotateY(24deg)' }}
                className="absolute h-48 w-48 rounded-full border border-dashed border-[#F5E08E]/40 sm:h-56 sm:w-56"
              />
            </>
          )}

          {/* SERVICES: Rotating CAD Precision Blueprint Frame + Horizontal Laser Scan */}
          {variant === 'services' && !prefersReduced && (
            <>
              <motion.div
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute h-44 w-44 rounded-3xl border border-[#60A5FA]/45 sm:h-52 sm:w-52"
              >
                <span className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full bg-[#60A5FA]" />
                <span className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-full bg-[#F5E08E]" />
              </motion.div>
              <motion.div
                animate={{ rotate: [45, -45, 45] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute h-36 w-36 rounded-2xl border border-dashed border-[#F5E08E]/40 sm:h-44 sm:w-44"
              />
            </>
          )}

          {/* PRODUCTS: Isometric 3D Rotating Vault Diamonds + Emerald Pulse Corners */}
          {variant === 'products' && !prefersReduced && (
            <>
              <motion.div
                animate={{ rotateZ: [45, 135, 225, 315, 405], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(48deg)' }}
                className="absolute h-52 w-52 rounded-[26px] border-2 border-[#34D399]/50 shadow-[0_0_24px_rgba(52,211,153,0.18)] sm:h-60 sm:w-60"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#F5E08E] shadow-[0_0_10px_#F5E08E]" />
              </motion.div>
              <motion.div
                animate={{ rotateZ: [-45, -135, -225, -315, -405] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(48deg)' }}
                className="absolute h-40 w-40 rounded-2xl border border-dashed border-[#F5E08E]/45 sm:h-44 sm:w-44"
              />
            </>
          )}

          {/* CONTACT: Concentric Expanding Sonar Dispatch Waves */}
          {variant === 'contact' && !prefersReduced && (
            <>
              {[0, 0.9, 1.8].map((delaySec) => (
                <motion.div
                  key={`sonar-${delaySec}`}
                  initial={{ scale: 0.45, opacity: 0.75 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{
                    duration: 2.7,
                    delay: delaySec,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute h-44 w-44 rounded-full border border-[#38BDF8]/65 sm:h-52 sm:w-52"
                />
              ))}
            </>
          )}
        </div>

        {/* Center Floating 3D Eagle Emblem (Unique Motion Per Page) */}
        <motion.div
          style={prefersReduced ? undefined : { transform: 'translateZ(40px)' }}
          animate={
            prefersReduced
              ? undefined
              : variant === 'products'
                ? { y: [0, -7, 0], rotateY: [-6, 6, -6] }
                : variant === 'services'
                  ? { y: [0, -5, 0], rotateZ: [-2, 2, -2] }
                  : variant === 'contact'
                    ? { scale: [1, 1.04, 1], y: [0, -4, 0] }
                    : { y: [0, -6, 0] }
          }
          transition={
            prefersReduced ? undefined : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 flex flex-1 flex-col items-center justify-center py-4 text-center"
        >
          <div
            style={{ borderColor: cfg.accentColor }}
            className="relative flex h-20 w-20 select-none items-center justify-center overflow-hidden rounded-full border-2 bg-white p-2 shadow-[0_14px_34px_rgba(0,0,0,0.45),0_0_24px_rgba(245,224,142,0.28)] sm:h-24 sm:w-24"
          >
            <img
              src={content.photos.brandLogo}
              alt={`${content.brand.name} 3D Emblem`}
              width={96}
              height={96}
              decoding="async"
              draggable={false}
              className="pointer-events-none h-full w-full select-none rounded-full object-contain"
            />
          </div>
          <span className="mt-3 text-xs font-extrabold tracking-[0.2em] text-[#F5E08E] uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
            {variant === 'about' ? content.brand.name : cfg.centerLabel}
          </span>
          <span className="mt-0.5 text-[11px] font-medium text-slate-200 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            {variant === 'about' ? content.brand.tagline : cfg.bottomBadge}
          </span>
        </motion.div>

        {/* Bottom Elevated 3D Feature Mini-Cards With Kinetic Alternating Highlight Pulse */}
        <div
          style={prefersReduced ? undefined : { transform: 'translateZ(28px)' }}
          className="relative z-10 grid w-full grid-cols-2 gap-2.5"
        >
          {cfg.cards.map((item, idx) => {
            const Icon = item.icon;
            const isHighlighted = idx === activeCardIdx;
            return (
              <motion.div
                key={item.title}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: isHighlighted ? -4 : 0,
                        scale: isHighlighted ? 1.02 : 1,
                      }
                }
                whileHover={prefersReduced ? undefined : { y: -5, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={
                  isHighlighted
                    ? { borderColor: cfg.accentColor }
                    : undefined
                }
                className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[#D4AF37]/40 bg-[#081326]/92 px-3 py-2.5 transition-colors hover:border-[#F5E08E]"
              >
                <motion.span
                  animate={
                    isHighlighted && !prefersReduced
                      ? variant === 'products'
                        ? { x: [-2, 3, 0] }
                        : variant === 'services'
                          ? { rotate: [0, -14, 14, 0] }
                          : { rotateY: [0, 360] }
                      : { x: 0, rotate: 0, rotateY: 0 }
                  }
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={
                    isHighlighted
                      ? { backgroundColor: `${cfg.accentColor}30`, color: cfg.accentColor }
                      : undefined
                  }
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/18 text-[#F5E08E]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
                <div className="min-w-0">
                  <span className="block truncate text-[12px] font-bold text-white">
                    {item.title}
                  </span>
                  <span className="block truncate text-[10.5px] text-slate-300">
                    {item.sub}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

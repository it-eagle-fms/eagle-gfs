import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import heroTrade01Img from '@/assets/images/hero-trade-01-electrical.jpg';
import heroTrade02Img from '@/assets/images/hero-trade-02-plumbing.jpg';
import heroTrade03Img from '@/assets/images/hero-trade-03-carpentry.jpg';
import heroTrade04Img from '@/assets/images/hero-trade-04-painting.jpg';
import heroTrade05Img from '@/assets/images/hero-trade-05-welding.jpg';
import heroTrade06Img from '@/assets/images/hero-trade-06-fabrication.jpg';
import heroTrade07Img from '@/assets/images/hero-trade-07-civil.jpg';
import heroTrade08Img from '@/assets/images/hero-trade-08-toughened-glass.jpg';
import heroTrade09Img from '@/assets/images/hero-trade-09-vinyl-film.jpg';
import heroTrade10Img from '@/assets/images/hero-trade-10-carpet-chair.jpg';
import heroTrade11Img from '@/assets/images/hero-trade-11-tiles-marble.jpg';
import heroTrade12Img from '@/assets/images/hero-trade-12-sensor-amc.jpg';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { useSiteContent } from '@/store/siteContentContext';

interface HeroSlide {
  serviceId: string;
  photo: string;
  alt: string;
}

const INDIAN_HERO_SLIDES: HeroSlide[] = [
  {
    serviceId: 'electricals-electronics',
    photo: heroTrade01Img,
    alt: 'Global Facility Solution electrical specialist testing commercial MCB distribution panel with safety gear',
  },
  {
    serviceId: 'plumbing',
    photo: heroTrade02Img,
    alt: 'Global Facility Solution plumber servicing commercial copper manifold and shut-off valves',
  },
  {
    serviceId: 'carpentry',
    photo: heroTrade03Img,
    alt: 'Global Facility Solution carpenter fitting precision commercial timber cabinet hinges',
  },
  {
    serviceId: 'painting',
    photo: heroTrade04Img,
    alt: 'Global Facility Solution painter rolling clean commercial interior coating in office suite',
  },
  {
    serviceId: 'welding',
    photo: heroTrade05Img,
    alt: 'Global Facility Solution welder performing shielded arc welding on structural steel frame',
  },
  {
    serviceId: 'fabrication',
    photo: heroTrade06Img,
    alt: 'Global Facility Solution fabrication specialist finishing welded steel framework with angle grinder',
  },
  {
    serviceId: 'civil',
    photo: heroTrade07Img,
    alt: 'Global Facility Solution civil mason repairing structural concrete pillar with plaster trowel',
  },
  {
    serviceId: 'toughened-glass',
    photo: heroTrade08Img,
    alt: 'Global Facility Solution glazier installing frameless toughened glass office partition with vacuum lifters',
  },
  {
    serviceId: 'vinyl-film',
    photo: heroTrade09Img,
    alt: 'Global Facility Solution specialist applying frosted acoustic privacy vinyl film onto glass partition',
  },
  {
    serviceId: 'carpet-chair-shampooing',
    photo: heroTrade10Img,
    alt: 'Global Facility Solution technician operating commercial carpet extraction machine in workstation zone',
  },
  {
    serviceId: 'tiles-marble-work',
    photo: heroTrade11Img,
    alt: 'Global Facility Solution flooring specialist leveling large-format vitrified floor tile with rubber mallet',
  },
  {
    serviceId: 'urinal-water-tap-sensor-amc',
    photo: heroTrade12Img,
    alt: 'Global Facility Solution technician calibrating automatic commercial washroom sensor faucet control box',
  },
];

const HERO_SLIDE_INTERVAL_MS = 1350;

interface FacilityShowcaseSliderProps {
  onSelectService?: (serviceId: string) => void;
}

function useIsDesktopLg(): boolean {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return isDesktop;
}

function useActiveServiceSlide(enabled: boolean) {
  const { content } = useSiteContent();
  const services = content.services;
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasAdvanced, setHasAdvanced] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const total = INDIAN_HERO_SLIDES.length;

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  useEffect(() => {
    if (!enabled || prefersReduced || !isInView) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setHasAdvanced(true);
      setActiveIndex((prev) => (prev + 1) % total);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [enabled, prefersReduced, isInView, total]);

  const currentSlide = INDIAN_HERO_SLIDES[activeIndex] ?? INDIAN_HERO_SLIDES[0];
  const activeService =
    services.find((s) => s.id === currentSlide.serviceId) ?? services[0];
  const customPhotoSrc = content.photos.heroSlides?.[activeIndex];
  const resolvedPhotoSrc =
    customPhotoSrc && customPhotoSrc.startsWith('data:')
      ? customPhotoSrc
      : currentSlide.photo;

  return {
    stageRef,
    hasAdvanced,
    activeService,
    photoSrc: resolvedPhotoSrc,
    photoAlt: currentSlide.alt,
  };
}

export function FacilityShowcaseSlider({
  onSelectService: _onSelectService,
}: FacilityShowcaseSliderProps) {
  void _onSelectService;
  const isDesktopLg = useIsDesktopLg();
  const { stageRef, hasAdvanced, activeService, photoSrc, photoAlt } =
    useActiveServiceSlide(isDesktopLg);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      data-page-bg="home-hero"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Right-aligned desktop stage sized for crisp 12-trade portrait technician frames */}
      {isDesktopLg && (
        <div className="absolute inset-y-0 right-0 left-[47%] overflow-hidden">
          {!hasAdvanced ? (
            <img
              src={photoSrc}
              alt={photoAlt}
              width={768}
              height={891}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_16%] brightness-[1.04] contrast-[1.03] saturate-[1.04]"
            />
          ) : (
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={`${activeService.id}-${photoSrc}`}
                src={photoSrc}
                alt={photoAlt}
                width={768}
                height={891}
                fetchPriority="auto"
                loading="eager"
                decoding="async"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.36, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover object-[50%_16%] brightness-[1.04] contrast-[1.03] saturate-[1.04] will-change-transform"
              />
            </AnimatePresence>
          )}

          {/* Soft left-edge feather blending seamlessly beside the hero text column */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-[linear-gradient(90deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.52)_46%,transparent_100%)] dark:bg-[linear-gradient(90deg,rgba(13,22,39,0.96)_0%,rgba(13,22,39,0.55)_46%,transparent_100%)]"
          />
        </div>
      )}

      {/* Left-Column Crisp Surface */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.88)_100%)] lg:right-[53%] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(13,22,39,0.94)_0%,rgba(13,22,39,0.9)_100%)] dark:lg:bg-[linear-gradient(90deg,rgba(13,22,39,0.98)_0%,rgba(13,22,39,0.94)_100%)]"
      />

      {/* Crisp Static Metallic-Gold Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 left-[47%] z-10 hidden w-[2px] bg-[linear-gradient(180deg,transparent_0%,rgba(212,175,55,0.5)_20%,rgba(212,175,55,0.5)_80%,transparent_100%)] lg:block"
      />

      {/* Blended Architectural Circuit Traces on Left Side Beside Photo */}
      <ElectricalBackdrop
        variant="hero"
        className="z-10 opacity-45 [mask-image:linear-gradient(to_right,black_0%,black_44%,transparent_58%)] dark:opacity-30"
      />
    </div>
  );
}

/**
 * Clean mobile & tablet inline preview card showing all 12 Global Facility Solution
 * technician photos cycling smoothly without downloading duplicate desktop images.
 */
export function MobileFacilityHeroCard({
  onSelectService: _onSelectService,
}: FacilityShowcaseSliderProps) {
  void _onSelectService;
  const isDesktopLg = useIsDesktopLg();
  const { stageRef, hasAdvanced, activeService, photoSrc, photoAlt } =
    useActiveServiceSlide(!isDesktopLg);

  if (isDesktopLg) return null;

  return (
    <div
      ref={stageRef}
      className="mt-7 overflow-hidden rounded-[var(--radius-lg)] border border-[#D4AF37]/55 bg-[#111E33] shadow-xl lg:hidden"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
        {!hasAdvanced ? (
          <img
            src={photoSrc}
            alt={photoAlt}
            width={768}
            height={891}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_16%] brightness-[1.04] contrast-[1.03] saturate-[1.04]"
          />
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={`${activeService.id}-${photoSrc}`}
              src={photoSrc}
              alt={photoAlt}
              width={768}
              height={891}
              fetchPriority="auto"
              decoding="async"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.36, ease: 'easeOut' }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_16%] brightness-[1.04] contrast-[1.03] saturate-[1.04]"
            />
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

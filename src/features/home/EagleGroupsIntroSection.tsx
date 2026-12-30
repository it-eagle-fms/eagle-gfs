import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  MapPin,
  Package,
  Users,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutBoardroomEagleImg from '@/assets/images/about-boardroom-eagle.webp';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import {
  AnimatedHeading,
  Container,
  CountUpValue,
  EyebrowBadge,
  RevealBlock,
} from '@/components/ui';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';

const STAT_ICONS = [CalendarCheck, Building2, Users, MapPin] as const;

const PILLAR_CARDS = [
  {
    title: 'Facility Maintenance & AMCs',
    summary:
      'Scheduled preventive checks, urgent repairs, interior refurbishment, washroom sensor upkeep, and workspace cleaning managed across 12 in-house trades.',
    to: ROUTES.SERVICES,
    linkLabel: 'View All Service Trades',
    icon: Wrench,
    cardClass:
      'border-[#D4AF37]/40 border-l-4 border-l-[#182B49] bg-[#FFFFFF] text-[#182B49] shadow-[0_14px_34px_rgba(24,43,73,0.08)] dark:bg-[#182B49] dark:text-white',
    iconClass: 'bg-[#182B49] text-[#F7E7A1]',
  },
  {
    title: 'Commercial Material Supply',
    summary:
      'Consolidated bulk procurement covering electricals, sanitaryware, hardware, paints, housekeeping consumables, stationery, pantry items, and safety gear.',
    to: ROUTES.PRODUCTS,
    linkLabel: 'Browse Supply Categories',
    icon: Package,
    cardClass:
      'border-[#D4AF37]/55 border-l-4 border-l-[#D4AF37] bg-white text-[#182B49] shadow-[0_14px_34px_rgba(24,43,73,0.08)] dark:bg-[#182B49] dark:text-white',
    iconClass:
      'bg-[linear-gradient(135deg,#B8860B_0%,#D4AF37_25%,#F7E7A1_50%,#D4AF37_75%,#B8860B_100%)] text-[#182B49]',
  },
] as const;

/**
 * Pure White + Deep Navy (#182B49) + Metallic Gold intro section focused on
 * Eagle GFS track record metrics, core service pillars, and Managing Director message.
 */
export function EagleGroupsIntroSection() {
  const { content } = useSiteContent();
  const stats = content.stats;
  const [highlightedStatIdx, setHighlightedStatIdx] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = statsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setHighlightedStatIdx((prev) => (prev + 1) % stats.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isInView, stats.length]);

  return (
    <section
      id="about-eagle-groups"
      className="relative overflow-hidden bg-white/80 py-8 text-[#182B49] [content-visibility:auto] [contain-intrinsic-size:auto_520px] sm:py-10 md:py-12 dark:bg-[#111E33]/82 dark:text-white"
    >
      <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />
      <CorporateSectionBackdrop
        imageSrc={aboutBoardroomEagleImg}
        tone="muted"
        dataPageBg="home-intro"
      />
      <SectionBackgroundFX variant="about" tone="light" />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eagle Logo + Overview + 4 KPI Stats */}
          <div className="lg:col-span-6">
            <RevealBlock direction="right" distance={26}>
              <div className="flex flex-wrap items-center gap-3">
                <motion.span
                  whileHover={{ scale: 1.07, rotate: 4 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1.5 ring-2 ring-[#D4AF37]/90 shadow-[0_8px_24px_rgba(24,43,73,0.18)] sm:h-16 sm:w-16"
                >
                  <img
                    src={content.photos.brandLogo}
                    alt={`${content.brand.name} circular emblem`}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-full object-contain"
                  />
                </motion.span>
                <EyebrowBadge tone="navy">{content.homeCopy.introEyebrow}</EyebrowBadge>
              </div>

              <AnimatedHeading
                as="h2"
                size="xl"
                className="mt-4 text-[#182B49] uppercase sm:mt-5 dark:text-white"
              >
                {content.homeCopy.introHeading}{' '}
                <span className="bg-[linear-gradient(135deg,#705008_0%,#8A6305_55%,#705008_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(135deg,#D4AF37_0%,#F5E08E_50%,#B8860B_100%)]">
                  {content.homeCopy.introHighlightedHeading}
                </span>
              </AnimatedHeading>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-700 sm:text-[16px] md:text-[17px] dark:text-slate-200">
                {content.homeCopy.introParagraph}
              </p>

              <div className="mt-4">
                <Link
                  to={ROUTES.ABOUT}
                  className="eg-gold-underline inline-flex items-center gap-1.5 text-sm font-bold text-[#75540C] dark:text-[#F5E08E]"
                >
                  <span>Read Our Vision, Mission &amp; Company Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </RevealBlock>

            {/* Unified Deep Navy & Metallic Gold Architectural KPI Ribbon */}
            <motion.div
              ref={statsRef}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-2 gap-1.5 rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#182B49] p-1.5 shadow-[0_18px_40px_-18px_rgba(24,43,73,0.45)] sm:grid-cols-4"
            >
              {stats.map((stat, idx) => {
                const StatIcon = STAT_ICONS[idx % STAT_ICONS.length];
                const isActive = !prefersReducedMotion && highlightedStatIdx === idx;
                return (
                  <div
                    key={stat.label}
                    onMouseEnter={() => setHighlightedStatIdx(idx)}
                    className="relative flex cursor-default flex-col items-center rounded-[var(--radius-lg)] px-3 py-5 text-center transition-colors duration-300"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="eagle-stat-active-frame"
                        transition={{ type: 'spring', stiffness: 170, damping: 26 }}
                        className="pointer-events-none absolute inset-0 rounded-[var(--radius-lg)] border border-[#D4AF37]/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.03)_100%)] shadow-[inset_0_1px_0_rgba(245,224,142,0.35)]"
                        aria-hidden="true"
                      >
                        <span className="absolute inset-x-5 top-0 block h-[2.5px] rounded-full bg-[linear-gradient(90deg,transparent_0%,#F5E08E_50%,transparent_100%)]" />
                      </motion.div>
                    )}

                    <div
                      className={`relative z-10 mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isActive
                          ? 'border-[#F5E08E]/80 bg-[#D4AF37]/20 text-[#F5E08E]'
                          : 'border-white/15 bg-white/[0.06] text-slate-300'
                      }`}
                    >
                      <StatIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>

                    {stat.id === 'established' ? (
                      <span
                        className={`relative z-10 block text-[26px] leading-tight font-extrabold tracking-tight transition-colors duration-300 sm:text-[30px] ${
                          isActive ? 'text-[#F5E08E]' : 'text-white'
                        }`}
                      >
                        {stat.target}
                        {stat.suffix}
                      </span>
                    ) : (
                      <CountUpValue
                        target={stat.target}
                        startFrom={stat.startFrom}
                        suffix={stat.suffix}
                        className={`relative z-10 block text-[26px] leading-tight font-extrabold tracking-tight transition-colors duration-300 sm:text-[30px] ${
                          isActive ? 'text-[#F5E08E]' : 'text-white'
                        }`}
                      />
                    )}
                    <span
                      className={`relative z-10 mt-1 block text-[11.5px] font-semibold tracking-[0.08em] uppercase transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-slate-300/85'
                      }`}
                    >
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Two Focused GFS Operational Pillars */}
          <div className="lg:col-span-6 lg:pt-2">
            <RevealBlock direction="left" distance={26} delay={0.08}>
              <div className="mb-5">
                <p className="text-[13.5px] font-extrabold tracking-[0.18em] text-[#75540C] uppercase dark:text-[#F5E08E]">
                  Core Operations
                </p>
                <AnimatedHeading
                  as="h3"
                  size="lg"
                  direction="left"
                  className="mt-1 text-[#182B49] dark:text-white"
                >
                  Services &amp; Supply Together
                </AnimatedHeading>
              </div>
            </RevealBlock>

            <div className="space-y-5">
              {PILLAR_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Tilt3DCard key={card.title} maxTilt={5}>
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 'some' }}
                      transition={{ duration: 0.48, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-[var(--radius-lg)] border p-5 transition-shadow duration-300 hover:shadow-xl sm:p-6 ${card.cardClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${card.iconClass}`}
                        >
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <h4 className="text-h4 font-bold text-[#182B49] dark:text-white">
                          {card.title}
                        </h4>
                      </div>

                      <p className="text-small mt-3.5 leading-relaxed text-slate-700 dark:text-slate-200">
                        {card.summary}
                      </p>

                      <div className="mt-4">
                        <Link
                          to={card.to}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#75540C] hover:underline dark:text-[#F5E08E]"
                        >
                          <span>{card.linkLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

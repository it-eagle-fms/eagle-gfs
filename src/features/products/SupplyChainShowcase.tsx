import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Boxes,
  Building,
  CheckCircle2,
  ClipboardCheck,
  Package,
  Truck,
} from 'lucide-react';
import aboutElectricalKitImg from '@/assets/images/about-electrical-kit.webp';
import civilGridWarehouseAisleImg from '@/assets/images/civil-grid-warehouse-aisle.webp';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import {
  AnimatedHeading,
  Container,
  EyebrowBadge,
  ImageReveal,
  RevealBlock,
} from '@/components/ui';
import { PRODUCT_SUPPLY_CATEGORIES } from '@/constants/servicesData';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

const SUPPLY_STAGES = [
  {
    step: '01',
    title: 'Direct Brand Sourcing',
    subtitle: 'Approved Industrial Manufacturers',
    description:
      'Commercial electricals, plumbing spares, hardware, and workplace essentials sourced directly through trusted supply tie-ups.',
    icon: Boxes,
    accent: '#D97706',
  },
  {
    step: '02',
    title: 'Multi-Category Inventory',
    subtitle: `${PRODUCT_SUPPLY_CATEGORIES.length} Core Business Categories`,
    description:
      'Consolidated stock spanning housekeeping consumables, office stationery, pantry items, safety tools, and building spares.',
    icon: Package,
    accent: '#2563EB',
  },
  {
    step: '03',
    title: 'Quality & Spec Verification',
    subtitle: 'Matched to Building Standards',
    description:
      'Every order is checked against your site list and technical specifications prior to packing and dispatch.',
    icon: ClipboardCheck,
    accent: '#0D9488',
  },
  {
    step: '04',
    title: 'Consolidated Dispatch',
    subtitle: 'Single-Vendor Delivery',
    description:
      'Scheduled bulk and recurring shipments coordinated together—eliminating fragmented multi-vendor purchasing.',
    icon: Truck,
    accent: '#7C3AED',
  },
  {
    step: '05',
    title: 'Commercial & Plant Handover',
    subtitle: 'Ready for Site Teams',
    description:
      'Delivered cleanly to hotels, factories, corporate offices, hospitals, malls, and institutions.',
    icon: Building,
    accent: '#16A34A',
  },
] as const;

interface SupplyChainShowcaseProps {
  compact?: boolean;
}

const PIPELINE_CYCLE_MS = 1650;

/**
 * Unique 5-Stage 3D Dome Wave & Traveling Conveyor Showcase (01 -> 05):
 * Unlike the Coverflow or 3-Card Relay, a glowing shipment waypoint glides across
 * all 5 stations while generating a spatial amphitheater wave (center peak + angled
 * neighbor steps) paired with 5 unique domain icon motions. Pauses off-screen/hover.
 */
export function SupplyChainShowcase({ compact = false }: SupplyChainShowcaseProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [tiltCard, setTiltCard] = useState<{
    idx: number;
    rx: number;
    ry: number;
  } | null>(null);

  const pipelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  useEffect(() => {
    const node = pipelineRef.current;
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
    if (prefersReduced || isPaused || !isInView) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveStage((prev) => (prev + 1) % SUPPLY_STAGES.length);
    }, PIPELINE_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, isInView]);

  const handleCardMove = (idx: number, e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTiltCard({
      idx,
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  const progressRatio = (activeStage / (SUPPLY_STAGES.length - 1)) * 100;

  return (
    <section
      className={`relative overflow-hidden border-t border-[#D4AF37]/25 bg-[var(--bg-surface)]/82 ${
        compact ? 'py-7 sm:py-9' : 'py-8 sm:py-11'
      }`}
    >
      <CorporateSectionBackdrop
        imageSrc={civilGridWarehouseAisleImg}
        tone="muted"
        dataPageBg="products-supply-chain"
      />
      <SectionBackgroundFX variant="projects" tone="light" />
      <Container className="relative z-10">
        <RevealBlock className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <EyebrowBadge icon={Truck} tone="light">
              Procurement &amp; Supply Chain
            </EyebrowBadge>
            <AnimatedHeading
              as="h2"
              size="xl"
              className="mt-4 text-[#182B49] uppercase dark:text-white"
            >
              DEPENDABLE PROCUREMENT.{' '}
              <span className="animate-eg-shimmer bg-[linear-gradient(135deg,#996515_0%,#B8860B_50%,#D4AF37_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(135deg,#D4AF37_0%,#F5E08E_50%,#B8860B_100%)]">
                EFFICIENT SUPPLY.
              </span>
            </AnimatedHeading>
            <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--text-body)] sm:text-[16.5px]">
              Organized procurement and scheduled dispatch structured for single-vendor facility restocking.
            </p>
          </div>
        </RevealBlock>

        {/* Organized Bulk Dispatch Spotlight */}
        <ImageReveal className="mb-10">
          <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/40 bg-white text-[#182B49] shadow-[var(--eg-shadow-card)] lg:grid-cols-12 dark:bg-[#182B49] dark:text-white">
            <div className="relative h-56 overflow-hidden lg:col-span-5 lg:h-full lg:min-h-[220px]">
              <img
                src={aboutElectricalKitImg}
                alt="Prepared commercial facility electrical supply kit ready for delivery"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="p-6 sm:p-7 lg:col-span-7">
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#8A6811] uppercase dark:text-[#F5E08E]">
                Single-Source Bulk &amp; Recurring Orders
              </span>
              <h3 className="text-h3 mt-2 text-[#182B49] dark:text-white">
                Consolidated Delivery Matched to Your Site Checklist
              </h3>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                Bundle monthly consumables, technical spares, and safety equipment into one planned delivery aligned with your property maintenance schedule.
              </p>
            </div>
          </div>
        </ImageReveal>

        {/* Connected 5-Stage 3D Dome Wave Pipeline */}
        <div
          ref={pipelineRef}
          data-supply-pipeline="true"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setTiltCard(null);
          }}
          style={{ perspective: '1500px' }}
          className="relative"
        >
          {/* Desktop Animated Shipment Progress Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-10 left-10 hidden h-[3px] rounded-full bg-[#D4AF37]/25 lg:block"
          >
            <motion.div
              animate={{ width: `${progressRatio}%` }}
              transition={{ duration: prefersReduced ? 0.05 : 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full rounded-full bg-[linear-gradient(90deg,#D97706_0%,#D4AF37_50%,#16A34A_100%)]"
            >
              {!prefersReduced && (
                <span className="absolute -top-1 -right-1.5 h-3 w-3 rounded-full bg-[#F5E08E] ring-2 ring-[#182B49] shadow-[0_0_10px_rgba(212,175,55,0.85)]" />
              )}
            </motion.div>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-5">
            {SUPPLY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const dist = Math.abs(idx - activeStage);
              const isPeak = dist === 0;
              const isNeighbor = dist === 1;
              const customTilt = tiltCard?.idx === idx ? tiltCard : null;

              // Unique amphitheater dome curve: active center rises highest, immediate neighbors lean inward slightly
              const domeY = isPeak ? -12 : isNeighbor ? -4 : 0;
              const domeRotY = isPeak ? 0 : idx < activeStage ? 4.5 : -4.5;
              const domeRotX = isPeak ? 3 : 0;

              return (
                <motion.div
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  onPointerMove={(e) => handleCardMove(idx, e)}
                  onPointerLeave={() => setTiltCard(null)}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          y: domeY,
                          scale: isPeak ? 1.03 : isNeighbor ? 1 : 0.975,
                          rotateX: customTilt ? customTilt.rx : domeRotX,
                          rotateY: customTilt ? customTilt.ry : domeRotY,
                        }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformStyle: 'preserve-3d',
                    borderColor: isPeak ? stage.accent : 'rgba(212,175,55,0.35)',
                  }}
                  className={cn(
                    'group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border-2 bg-[var(--bg-surface)] p-5 transition-shadow duration-300',
                    isPeak
                      ? 'shadow-[0_24px_48px_-14px_rgba(24,43,73,0.22)] ring-1 ring-[#D4AF37]/40'
                      : 'shadow-[var(--eg-shadow-card)] hover:border-[#D4AF37]',
                  )}
                >
                  {/* Animated Top Accent Spine */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ scaleX: isPeak ? 1 : 0.3 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    style={{ backgroundColor: stage.accent }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px] origin-left"
                  />

                  {/* Subtle Arrival Glint Sweep When Active */}
                  {isPeak && !prefersReduced && (
                    <motion.span
                      key={`supply-glint-${activeStage}`}
                      aria-hidden="true"
                      initial={{ x: '-120%', opacity: 0.65 }}
                      animate={{ x: '160%', opacity: 0 }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="pointer-events-none absolute -inset-y-10 left-0 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.55)_50%,transparent_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,rgba(245,224,142,0.16)_50%,transparent_100%)]"
                    />
                  )}

                  <div style={{ transform: 'translateZ(18px)' }}>
                    <div className="flex items-center justify-between gap-2">
                      {/* 5 Distinct Domain-Matched Animated Station Badges */}
                      <span
                        style={
                          isPeak
                            ? { backgroundColor: stage.accent, color: '#FFFFFF' }
                            : undefined
                        }
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#182B49] text-[#F5E08E] ring-2 ring-[#D4AF37]/60 transition-colors duration-300"
                      >
                        {idx === 0 && (
                          <motion.div
                            animate={isPeak && !prefersReduced ? { scale: [1, 1.2, 1], y: [0, -3, 0] } : { scale: 1, y: 0 }}
                            transition={{ duration: 0.65 }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </motion.div>
                        )}
                        {idx === 1 && (
                          <motion.div
                            animate={isPeak && !prefersReduced ? { rotateY: [0, 360] } : { rotateY: 0 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </motion.div>
                        )}
                        {idx === 2 && (
                          <motion.div
                            animate={isPeak && !prefersReduced ? { rotateZ: [0, -12, 10, 0] } : { rotateZ: 0 }}
                            transition={{ duration: 0.7 }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </motion.div>
                        )}
                        {idx === 3 && (
                          <motion.div
                            animate={isPeak && !prefersReduced ? { x: [-4, 5, 0] } : { x: 0 }}
                            transition={{ duration: 0.7 }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </motion.div>
                        )}
                        {idx === 4 && (
                          <motion.div
                            animate={isPeak && !prefersReduced ? { y: [3, -3, 0], scale: [0.95, 1.15, 1] } : { y: 0, scale: 1 }}
                            transition={{ duration: 0.7 }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </motion.div>
                        )}
                      </span>
                      <span
                        style={isPeak ? { color: stage.accent } : undefined}
                        className="text-xs font-extrabold tracking-widest text-[#B8860B] transition-colors dark:text-[#F5E08E]"
                      >
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[15.5px] font-bold text-[var(--text-heading)]">
                      {stage.title}
                    </h3>
                    <p
                      style={isPeak ? { color: stage.accent } : undefined}
                      className="mt-1 text-[11.5px] font-semibold text-[#B8860B] transition-colors dark:text-[#F5E08E]"
                    >
                      {stage.subtitle}
                    </p>
                    <p className="text-caption mt-2 leading-relaxed text-[var(--text-muted)]">
                      {stage.description}
                    </p>
                  </div>
                  <div
                    style={{ transform: 'translateZ(12px)' }}
                    className="mt-4 flex items-center gap-1.5 border-t border-[var(--border-default)] pt-3 text-[11px] font-semibold text-[#16A34A]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Verified Supply Workflow</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

import { type MouseEvent, type ReactNode, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck2,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { ROUTES } from '@/routes/paths';
import { cn } from '@/utils/cn';

interface PreventiveStep {
  step: string;
  phaseTag: string;
  title: string;
  text: string;
  accentColor: string;
  cardSurfaceClass: string;
  cardActiveClass: string;
  badgeClass: string;
  iconBgClass: string;
  renderIcon: (className?: string) => ReactNode;
}

const PREVENTIVE_STEPS: readonly PreventiveStep[] = [
  {
    step: '01',
    phaseTag: 'Asset Mapping',
    title: 'Asset Audit & AMC Baseline',
    text: 'We catalogue your HVAC, UPS, fire alarm, diesel generator, and panel capacities during an on-site walkthrough to establish clear service intervals.',
    accentColor: '#0F766E',
    cardSurfaceClass:
      'border-[#0F766E]/25 bg-[#DFF2EE] hover:border-[#0F766E]/60 hover:bg-[#D5ECE8] dark:border-[#2DD4BF]/30 dark:bg-[#0B2229] dark:hover:bg-[#0F2C35]',
    cardActiveClass:
      'border-[#0F766E] bg-[#CEEBE6] shadow-[0_18px_38px_rgba(15,118,110,0.18)] dark:border-[#F5E08E] dark:bg-[#103039]',
    badgeClass:
      'border-[#0F766E]/30 bg-[#CBE6E1] text-[#0F524C] dark:border-white/15 dark:bg-white/10 dark:text-[#99F6E4]',
    iconBgClass:
      'border-[#0F766E]/35 bg-[#0F766E] text-[#F0FDFA] dark:border-[#2DD4BF]/50 dark:bg-[#134E4A]/80 dark:text-[#5EEAD4]',
    renderIcon: (className = 'h-5 w-5') => (
      <ClipboardCheck className={className} aria-hidden="true" />
    ),
  },
  {
    step: '02',
    phaseTag: 'Inspection Cycle',
    title: 'Preventive Inspection Calendar',
    text: 'Monthly, bi-monthly, and quarterly checks target thermal hotspots, loose terminals, fluid levels, battery impedance, and filter efficiency.',
    accentColor: '#B45309',
    cardSurfaceClass:
      'border-[#B45309]/25 bg-[#FAF0DA] hover:border-[#B45309]/60 hover:bg-[#F5E6C8] dark:border-[#FBBF24]/30 dark:bg-[#0B2229] dark:hover:bg-[#0F2C35]',
    cardActiveClass:
      'border-[#B45309] bg-[#F5E3BE] shadow-[0_18px_38px_rgba(180,83,9,0.16)] dark:border-[#F5E08E] dark:bg-[#103039]',
    badgeClass:
      'border-[#B45309]/30 bg-[#F3DFB8] text-[#78350F] dark:border-white/15 dark:bg-white/10 dark:text-[#FDE68A]',
    iconBgClass:
      'border-[#B45309]/35 bg-[#B45309] text-[#FFFBEB] dark:border-[#FBBF24]/50 dark:bg-[#78350F]/75 dark:text-[#FDE68A]',
    renderIcon: (className = 'h-5 w-5') => (
      <CalendarCheck2 className={className} aria-hidden="true" />
    ),
  },
  {
    step: '03',
    phaseTag: 'Compliance Logs',
    title: 'Documented Health Logs',
    text: 'Every scheduled visit finishes with signed inspection readings and practical recommendations so facility heads stay audit-ready year-round.',
    accentColor: '#047857',
    cardSurfaceClass:
      'border-[#047857]/25 bg-[#E0F2E9] hover:border-[#047857]/60 hover:bg-[#D2ECE0] dark:border-[#34D399]/30 dark:bg-[#0B2229] dark:hover:bg-[#0F2C35]',
    cardActiveClass:
      'border-[#047857] bg-[#CBE8D9] shadow-[0_18px_38px_rgba(4,120,87,0.18)] dark:border-[#F5E08E] dark:bg-[#103039]',
    badgeClass:
      'border-[#047857]/30 bg-[#CBE6D8] text-[#065F46] dark:border-white/15 dark:bg-white/10 dark:text-[#6EE7B7]',
    iconBgClass:
      'border-[#047857]/35 bg-[#047857] text-[#ECFDF5] dark:border-[#34D399]/50 dark:bg-[#064E3B]/80 dark:text-[#6EE7B7]',
    renderIcon: (className = 'h-5 w-5') => (
      <FileCheck2 className={className} aria-hidden="true" />
    ),
  },
  {
    step: '04',
    phaseTag: 'Spares Dispatch',
    title: 'Rapid Support & Genuine Spares',
    text: 'When urgent faults or worn components are detected, our supply desk coordinates approved commercial spares quickly alongside field technicians.',
    accentColor: '#0369A1',
    cardSurfaceClass:
      'border-[#0369A1]/25 bg-[#E0EEF8] hover:border-[#0369A1]/60 hover:bg-[#D1E7F6] dark:border-[#38BDF8]/30 dark:bg-[#0B2229] dark:hover:bg-[#0F2C35]',
    cardActiveClass:
      'border-[#0369A1] bg-[#C8E1F4] shadow-[0_18px_38px_rgba(3,105,161,0.18)] dark:border-[#F5E08E] dark:bg-[#103039]',
    badgeClass:
      'border-[#0369A1]/30 bg-[#CBE1F2] text-[#0C4A6E] dark:border-white/15 dark:bg-white/10 dark:text-[#7DD3FC]',
    iconBgClass:
      'border-[#0369A1]/35 bg-[#0369A1] text-[#F0F9FF] dark:border-[#38BDF8]/50 dark:bg-[#0C4A6E]/80 dark:text-[#7DD3FC]',
    renderIcon: (className = 'h-5 w-5') => (
      <Wrench className={className} aria-hidden="true" />
    ),
  },
];

interface PipelineCardProps {
  card: PreventiveStep;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  enable3D: boolean;
  prefersReduced: boolean;
}

function PipelineStepCard({
  card,
  index,
  isSelected,
  onSelect,
  enable3D,
  prefersReduced,
}: PipelineCardProps) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const glow = useMotionTemplate`radial-gradient(240px circle at ${smoothX}% ${smoothY}%, rgba(15, 118, 110, 0.14), transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      aria-pressed={isSelected}
      whileHover={enable3D ? { y: -6, rotateX: 3, rotateY: index % 2 === 0 ? -3 : 3 } : undefined}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformStyle: 'preserve-3d',
        transform: isSelected && !prefersReduced ? 'translateY(-6px)' : undefined,
      }}
      className={cn(
        'group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#F5E08E]',
        isSelected ? card.cardActiveClass : card.cardSurfaceClass,
      )}
    >
      {/* Top phase accent bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: card.accentColor }}
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-300',
          isSelected ? 'h-[3.5px] opacity-100' : 'h-[2.5px] opacity-70 group-hover:opacity-100',
        )}
      />

      {enable3D && (
        <motion.div
          aria-hidden="true"
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              style={{
                borderColor: card.accentColor,
                color: isSelected ? '#FFFFFF' : card.accentColor,
                backgroundColor: isSelected ? card.accentColor : 'rgba(255, 255, 255, 0.58)',
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-[var(--font-heading)] text-xs font-black tracking-tight shadow-xs transition-colors duration-300"
            >
              {card.step}
            </span>
            <span
              className={cn(
                'rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase',
                card.badgeClass,
              )}
            >
              {card.phaseTag}
            </span>
          </div>

          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6',
              card.iconBgClass,
            )}
          >
            {card.renderIcon('h-4.5 w-4.5')}
          </span>
        </div>

        <h3 className="mt-4 font-[var(--font-heading)] text-[16.5px] font-extrabold leading-snug text-[#0B2229] dark:text-white">
          {card.title}
        </h3>

        <p className="mt-2 text-[13.5px] leading-relaxed text-[#1F3A42] dark:text-[#DCEAF0]">
          {card.text}
        </p>
      </div>
    </motion.button>
  );
}

/**
 * Unique Soft Glacier-Mint, Seafoam & Warm Champagne light-color architectural
 * Control-Room Pipeline section (avoids harsh plain white and stays crisp & distinct).
 */
export function PreventiveAmcPipelineSection() {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;

  const progressPercent = ((selectedStepIndex + 1) / PREVENTIVE_STEPS.length) * 100;

  return (
    <section
      aria-label="Structured Preventive Maintenance Workflow"
      className="relative z-20 isolate mt-10 overflow-hidden rounded-[28px] border-2 border-[#0F766E]/30 bg-[linear-gradient(142deg,#E4F3F0_0%,#EDF6F3_48%,#F8EFE0_100%)] text-[#0B2229] shadow-[0_22px_54px_rgba(11,34,41,0.12)] dark:border-[#2DD4BF]/40 dark:bg-[linear-gradient(145deg,#07161B_0%,#0B2229_52%,#061318_100%)] dark:text-white dark:shadow-[0_24px_64px_rgba(6,19,24,0.38)]"
    >
      {/* Subtle architectural blueprint grid (strictly z-0 behind content) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-65 dark:opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 118, 110, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 118, 110, 0.08) 1px, transparent 1px), radial-gradient(circle at 88% 12%, rgba(217, 119, 6, 0.12), transparent 48%)',
          backgroundSize: '38px 38px, 38px 38px, 100% 100%',
        }}
      />

      {/* Top signature brushed teal-to-amber spectrum rule */}
      <div
        aria-hidden="true"
        className="relative z-10 h-[3.5px] w-full bg-[linear-gradient(90deg,#0F766E_0%,#D97706_55%,#0369A1_100%)]"
      />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        {/* Asymmetric Split Editorial Masthead */}
        <div className="grid grid-cols-1 items-start gap-7 border-b border-[#0F766E]/20 pb-8 lg:grid-cols-12 lg:gap-10 dark:border-[#2DD4BF]/25">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/35 bg-[#D1EBE6] px-3.5 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0B4F4A] uppercase shadow-2xs dark:border-[#2DD4BF]/50 dark:bg-[#0D2E36] dark:text-[#5EEAD4]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
              <span>Facility Maintenance Management</span>
            </span>

            <h2 className="mt-4 font-[var(--font-heading)] text-2xl font-extrabold leading-[1.18] tracking-tight text-[#0B2229] sm:text-3xl lg:text-[34px] dark:text-white">
              Structured Preventive Maintenance Services for Commercial Sites
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={ROUTES.SERVICES}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E4A52] px-5 py-2.5 text-xs font-extrabold text-[#F5FAFC] shadow-[0_10px_24px_rgba(14,74,82,0.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0A383F] sm:text-sm dark:bg-[linear-gradient(135deg,#F5E08E_0%,#D4AF37_100%)] dark:text-[#07161B]"
              >
                <span>View All Maintenance Trades</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.BLOG}
                className="inline-flex items-center gap-2 rounded-full border border-[#B45309]/40 bg-[#F7E8CA] px-5 py-2.5 text-xs font-bold text-[#78350F] transition-colors duration-200 hover:border-[#B45309] hover:bg-[#F3DCB0] sm:text-sm dark:border-[#2DD4BF]/55 dark:bg-[#0D2E36] dark:text-[#CCFBF1] dark:hover:border-[#F5E08E] dark:hover:text-[#F5E08E]"
              >
                <span>Read AMC Maintenance Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-3.5 border-l-2 border-[#0F766E]/45 pl-4 sm:pl-6 lg:col-span-6 dark:border-[#F5E08E]/60">
            <p className="text-sm leading-relaxed font-medium text-[#153139] sm:text-[15px] dark:text-[#E2F0F3]">
              Eagle GFS delivers Annual Maintenance Contracts for offices and commercial sites in Bangalore that depend on uninterrupted power, climate control, and building safety. Instead of waiting for critical systems to fail mid-operation, our engineering teams follow scheduled inspection calendars tailored to your equipment inventory.
            </p>
            <p className="text-sm leading-relaxed text-[#25454E] sm:text-[15px] dark:text-[#D0E4EA]">
              From multi-floor corporate towers, tech parks, and hotels to factories and institutions, each office AMC aligns preventive HVAC, UPS, fire alarm, diesel generator, and panel servicing with documented inspection logs and genuine spare replenishment under one contract.
            </p>
          </div>
        </div>

        {/* Connected 4-Stage 3D Pipeline Rail + Stepped Deck */}
        <div className="relative mt-8">
          {/* Desktop Glowing Horizontal Connector Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto mb-5 hidden max-w-[92%] items-center justify-between lg:flex"
          >
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#0F766E]/15 dark:bg-white/12">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-[linear-gradient(90deg,#0F766E_0%,#D97706_60%,#0369A1_100%)] transition-all duration-300 dark:bg-[linear-gradient(90deg,#2DD4BF_0%,#F5E08E_100%)]"
              />
            </div>
          </div>

          <div
            style={{ perspective: 1100 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PREVENTIVE_STEPS.map((card, index) => (
              <PipelineStepCard
                key={card.step}
                card={card}
                index={index}
                isSelected={index === selectedStepIndex}
                onSelect={() => setSelectedStepIndex(index)}
                enable3D={enable3D}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Factory,
  HeartPulse,
  Hotel,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutPlazaSiteAuditImg from '@/assets/images/about-plaza-site-audit.webp';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { RevealBlock, Section } from '@/components/ui';
import { PartnerBrandsMarquee } from '@/features/home/PartnerBrandsMarquee';
import { getProductRoute, getServiceRoute } from '@/routes/paths';
import { cn } from '@/utils/cn';

const SECTOR_CASE_HIGHLIGHTS = [
  {
    id: 'hospitality',
    sector: 'Hotels & Hospitality',
    icon: Hotel,
    headline: '24/7 Guest-Area Readiness & Restroom Sensor AMC',
    locationBadge: 'Bengaluru & Pan-India Properties',
    challenge:
      'Hospitality venues require silent off-peak maintenance for lighting, plumbing, washroom sensors, carpet care, and consistent tableware restocking.',
    solution:
      'Combined electrical AMC, automated urinal/tap sensor calibration, vinyl/glass touch-ups, carpet extraction, and monthly cutlery & housekeeping supply.',
    deliverables: [
      'Electrical & Sensor AMCs',
      'Carpet & Chair Shampooing',
      'Cutlery, Pantry & Housekeeping Supply',
    ],
    serviceLink: getServiceRoute('urinal-water-tap-sensor-amc'),
    materialLink: getProductRoute('cutlery-crockeries'),
  },
  {
    id: 'corporate',
    sector: 'IT Parks & Corporate Offices',
    icon: Building2,
    headline: 'Single-Vendor Upkeep & Consolidated Office Supply',
    locationBadge: 'Commercial Towers & Workspaces',
    challenge:
      'Admin teams often juggle multiple separate vendors for chair repairs, LED replacements, plumbing fixes, stationery, and pantry replenishment.',
    solution:
      'One Eagle GFS coordinator schedules weekend painting/carpentry, on-site chair hydraulic repairs, switchgear checks, and consolidated monthly consumables.',
    deliverables: [
      'Weekend Carpentry & Painting',
      'On-Site Workstation Chair Repair',
      'Stationery, Office Gear & Pantry Dispatch',
    ],
    serviceLink: getServiceRoute('carpet-chair-shampooing'),
    materialLink: getProductRoute('office-equipments'),
  },
  {
    id: 'industrial',
    sector: 'Factories & Manufacturing Plants',
    icon: Factory,
    headline: 'Heavy Switchgear Safety, Fabrication & Bulk Hardware',
    locationBadge: 'Industrial Sheds & Warehouses',
    challenge:
      'Production floors demand compliant panel upkeep, MS structural welding/fabrication, epoxy/civil repairs, and reliable PPE and power tools.',
    solution:
      'Scheduled thermal & panel inspections, on-site welding and custom safety railings, civil floor patching, and direct bulk tool/hardware delivery.',
    deliverables: [
      'Switchgear & Breaker Panel Checks',
      'MS Welding & Custom Fabrication',
      'Industrial Tools, PPE & Hardware Supply',
    ],
    serviceLink: getServiceRoute('welding'),
    materialLink: getProductRoute('tools-equipment'),
  },
  {
    id: 'healthcare',
    sector: 'Hospitals & Institutional Campuses',
    icon: HeartPulse,
    headline: 'Zero-Disruption Hygiene, Civil & Plumbing Reliability',
    locationBadge: 'Hospitals, Clinics & Institutions',
    challenge:
      'Active healthcare and educational facilities need responsive plumbing/sensor upkeep, anti-skid tiling, glass partitions, and clean execution.',
    solution:
      'Trained background-verified technicians execute scheduled night/low-traffic repairs paired with uninterrupted sanitaryware and hygiene consumables.',
    deliverables: [
      'Responsive Plumbing & Civil Maintenance',
      'Toughened Glass & Tile Restoration',
      'Sanitaryware & Hygiene Replenishment',
    ],
    serviceLink: getServiceRoute('plumbing'),
    materialLink: getProductRoute('housekeeping-materials'),
  },
] as const;

interface ClientTrustShowcaseProps {
  compact?: boolean;
  showPartners?: boolean;
}

/**
 * Grounded social proof: interactive sector execution case highlights & optional partner brand logo marquee.
 */
export function ClientTrustShowcase({
  compact = false,
  showPartners = false,
}: ClientTrustShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCase = SECTOR_CASE_HIGHLIGHTS[activeIndex];
  const ActiveIcon = activeCase.icon;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SECTOR_CASE_HIGHLIGHTS.length) % SECTOR_CASE_HIGHLIGHTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SECTOR_CASE_HIGHLIGHTS.length);
  };

  return (
    <Section
      id="client-proof"
      surface={compact ? 'default' : 'muted'}
      className="[content-visibility:auto] [contain-intrinsic-size:auto_620px]"
      backdrop={
        <CorporateSectionBackdrop
          imageSrc={aboutPlazaSiteAuditImg}
          tone="muted"
          dataPageBg="home-trust"
        />
      }
      eyebrow="Proven Facility Execution"
      title="Trusted Across Hospitality, Corporate, Industrial & Healthcare Sites"
      subtitle="See how Eagle GFS — Global Facility Solution Pvt. Ltd. streamlines single-vendor maintenance AMCs and consolidated brand supply for 100+ commercial clients across 20+ cities."
    >
      <div className="space-y-8">
        {/* Sector Switcher & Case Highlight Carousel */}
        <RevealBlock>
          <div className="rounded-[var(--radius-2xl)] border border-[#D4AF37]/45 bg-white p-5 shadow-[var(--eg-shadow-card)] sm:p-7 dark:bg-[#141A22]">
            {/* Top Controls: Sector Pills + Prev/Next Arrows */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-4">
              <div className="flex flex-wrap gap-2">
                {SECTOR_CASE_HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all',
                        isActive
                          ? 'eg-btn-gold text-[#182B49]'
                          : 'border border-[#D4AF37]/30 bg-[#FFFDF7] text-[#334155] hover:border-[#B8860B] dark:bg-[#182B49] dark:text-slate-200',
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.sector}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous sector highlight"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white text-[#182B49] transition-colors hover:bg-[#FFF8E7] dark:bg-[#182B49] dark:text-[#F5E08E]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next sector highlight"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white text-[#182B49] transition-colors hover:bg-[#FFF8E7] dark:bg-[#182B49] dark:text-[#F5E08E]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Active Case Study Body */}
            <motion.div
              key={activeCase.id}
              initial={{ opacity: 0.65, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#182B49] px-3 py-1 text-[11px] font-bold text-[#F5E08E]">
                    <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeCase.sector}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#FFF8E7] px-3 py-1 text-[11px] font-semibold text-[#75540C] dark:bg-[#182B49] dark:text-[#F5E08E]">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    <span>{activeCase.locationBadge}</span>
                  </span>
                </div>

                <h3 className="text-h3 text-[#182B49] dark:text-white">
                  {activeCase.headline}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-muted)] p-3.5">
                    <p className="text-[11px] font-bold tracking-wider text-[#75540C] uppercase dark:text-[#F5E08E]">
                      Operational Need
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                      {activeCase.challenge}
                    </p>
                  </div>
                  <div className="rounded-[var(--radius-md)] border border-[#D4AF37]/35 bg-[#FFFDF7] p-3.5 dark:bg-[#182B49]">
                    <p className="text-[11px] font-bold tracking-wider text-[#75540C] uppercase dark:text-[#F5E08E]">
                      Eagle GFS Execution
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-heading)]">
                      {activeCase.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[var(--radius-xl)] border border-[#D4AF37]/40 bg-[#182B49] p-5 text-white lg:col-span-5">
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#F5E08E] uppercase">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Scope Delivered</span>
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {activeCase.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-slate-100 sm:text-[13px]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E08E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/15 pt-4">
                  <Link
                    to={activeCase.serviceLink}
                    className="eg-btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#182B49]"
                  >
                    <span>Explore Trade</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={activeCase.materialLink}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span>View Materials</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </RevealBlock>

        {/* Partner Brands Scrolling Marquee (Shown on Home Page Only) */}
        {showPartners && <PartnerBrandsMarquee />}
      </div>
    </Section>
  );
}

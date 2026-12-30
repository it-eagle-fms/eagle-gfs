import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Check,
  ChevronDown,
  Clock,
  FileCheck2,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PreventiveAmcPipelineSection } from '@/features/amc/PreventiveAmcPipelineSection';
import { gfsBgGlassOperationsImg } from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { AMC_PILLAR_PHOTO_ALT, AMC_PILLAR_PHOTOS } from '@/constants/serviceMedia';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import { cn } from '@/utils/cn';

interface AmcPillar {
  number: string;
  collapsedLabel: string;
  title: string;
  subtitle: string;
  description: string;
  elaboration: string;
  scheduleLabel: string;
  responseLabel: string;
  scope: readonly [string, string, string, string];
  detailedChecklist: readonly string[];
  contractDeliverables: readonly string[];
  idealFacilities: readonly string[];
  benefit: string;
  accentHex: string;
  gradientClass: string;
  glowColor: string;
  renderIcon: (className?: string) => ReactNode;
}

const AMC_PILLARS: readonly AmcPillar[] = [
  {
    number: '01',
    collapsedLabel: 'HVAC',
    title: 'HVAC',
    subtitle: 'Heating, Ventilation & Commercial Air Conditioning AMC',
    description:
      'Upgrading to high-efficiency systems, carbon footprint reduction and smart building integration.',
    elaboration:
      'Eagle GFS — Global Facility Solution Pvt. Ltd. maintains commercial chillers, VRV/VRF units, split/cassette AC networks, AHUs, FCUs, and fresh-air ventilation across corporate offices, factories, and hospitality sites. Our preventive visits balance cooling output, eliminate airflow blockages, and catch compressor or electrical faults before peak summer loads cause shutdowns.',
    scheduleLabel: 'Monthly Preventive Check + Quarterly Deep Wash',
    responseLabel: 'Same-Day Priority Dispatch in Bengaluru',
    scope: [
      'Scheduled preventive maintenance',
      'Filter, coil & duct cleaning',
      'Refrigerant & pressure checks',
      'Energy-performance audits',
    ],
    detailedChecklist: [
      'Chemical coil & condenser fin washing for optimum heat exchange',
      'Air filter sanitization, drain pan clearing & anti-fungal tray treatment',
      'Suction/discharge pressure, superheat & refrigerant leak inspection',
      'Compressor amp-draw, belt tension, VFD & thermostat calibration',
      'AHU/FCU blower balancing and chilled-water actuator valve checks',
      'Thermal efficiency log & airflow performance sign-off per visit',
    ],
    contractDeliverables: [
      'Equipment-wise asset register & preventive calendar',
      'Signed digital/print service report after every scheduled visit',
      'Genuine OEM spares & refrigerant top-up coordination',
      'Emergency cooling failure call-out support during business hours',
    ],
    idealFacilities: [
      'Corporate Offices & IT Parks',
      'Server Rooms & Data Bays',
      'Hotels & Healthcare Suites',
      'Industrial & Clean Workspaces',
    ],
    benefit: 'Benefit: Lower energy bills and longer equipment life.',
    accentHex: '#60A5FA',
    gradientClass: 'bg-[linear-gradient(155deg,#1D63BE_0%,#134284_55%,#0B1F42_100%)]',
    glowColor: 'rgba(59, 130, 246, 0.34)',
    renderIcon: (className) => (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M32 32 C32 16 44 10 50 16 C56 22 46 30 32 32 Z" />
        <path d="M32 32 C48 32 54 44 48 50 C42 56 34 46 32 32 Z" />
        <path d="M32 32 C32 48 20 54 14 48 C8 42 18 34 32 32 Z" />
        <path d="M32 32 C16 32 10 20 16 14 C22 8 30 18 32 32 Z" />
        <circle cx="32" cy="32" r="4.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '02',
    collapsedLabel: 'Inverter & UPS',
    title: 'Inverter & UPS Services',
    subtitle: 'Online UPS, Static Inverters & Battery Bank Care AMC',
    description:
      'Instant backup power with zero or near-zero downtime. Protects sensitive electronics.',
    elaboration:
      'Critical workstations, medical bays, CCTV/access controls, and server racks cannot tolerate millisecond voltage drops or dead battery banks. Under our Inverter & UPS AMC, qualified technicians inspect rectifier/inverter stages, equalize DC bus voltages, clean battery terminals, and spot weak cells early so changeover stays seamless during grid outages.',
    scheduleLabel: 'Bi-Monthly Health Audit + Quarterly Load Test',
    responseLabel: 'Rapid Critical Power Support (9:30 AM – 6:30 PM)',
    scope: [
      'Battery health & capacity testing',
      'Load & backup-time testing',
      'Inverter / charger inspection',
      'Settings & alarm checks',
    ],
    detailedChecklist: [
      'Individual battery cell voltage, impedance & gravity benchmarking',
      'Terminal de-sulfation cleaning, torque verification & petroleum jelly seal',
      'Simulated mains-failure transfer & runtime load-bank testing',
      'Rectifier, IGBT stage, cooling fan & DC capacitor inspection',
      'Bypass switch functional test & overload/fault alarm verification',
      'Battery replacement forecasting before backup time degrades',
    ],
    contractDeliverables: [
      'Cell-by-cell battery health & runtime trend sheet',
      'Preventive dust extraction inside UPS power cabinets',
      'Matched tubular/SMF battery & genuine spares sourcing',
      'Priority emergency assistance for sudden backup drops',
    ],
    idealFacilities: [
      'IT Bays & Server Closets',
      'Diagnostic & Clinic Units',
      'Retail Billing & POS Counters',
      'Executive Cabins & Workstations',
    ],
    benefit: 'Benefit: Uninterrupted power for critical systems.',
    accentHex: '#F5E08E',
    gradientClass: 'bg-[linear-gradient(155deg,#D49823_0%,#8F6413_55%,#2B1E08_100%)]',
    glowColor: 'rgba(212, 175, 55, 0.36)',
    renderIcon: (className) => (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <polygon points="35,7 13,36 30,36 27,57 51,28 34,28" />
      </svg>
    ),
  },
  {
    number: '03',
    collapsedLabel: 'Fire Alarm',
    title: 'FAS – Fire Alarm Systems',
    subtitle: 'Addressable & Conventional Fire Detection Compliance AMC',
    description:
      'Service agreement to inspect, test and maintain fire detection and warning equipment.',
    elaboration:
      'Fire alarm panels, smoke/heat sensors, manual call points (MCPs), and hooters must work accurately every single day to safeguard lives and pass statutory safety audits. Eagle GFS performs systematic loop diagnostics, optical chamber cleaning, standby battery checks, and zone drill simulations with documented test logs for your safety team.',
    scheduleLabel: 'Monthly Loop Check + Quarterly Zone Simulation',
    responseLabel: 'Immediate Fault Clearing & Audit-Ready Logs',
    scope: [
      'Detector & sounder testing',
      'Control panel inspection',
      'Battery & wiring checks',
      'Zone-wise functional tests',
    ],
    detailedChecklist: [
      'Optical smoke & rate-of-rise heat detector sensitivity & dust cleaning',
      'Main & repeater FACP panel LED, display & trouble-event clearing',
      'Manual call point (MCP) break-glass & key-test activation checks',
      'Hooter, strobe sounder audibility & public-address relay trigger test',
      '24V standby SLA battery backup voltage & charger circuit verification',
      'Loop isolation, short-circuit fault tracing & end-of-line resistor checks',
    ],
    contractDeliverables: [
      'Zone-by-zone fire safety AMC inspection certificate & checklist',
      'False-alarm elimination through sensor chamber calibration',
      '24/7 fault logging guidance and spares replacement support',
      'Compliance documentation ready for insurance & statutory inspections',
    ],
    idealFacilities: [
      'Multi-Floor Corporate Towers',
      'Hotels, Hostels & Banquets',
      'Factories & Warehouses',
      'Hospitals & Educational Campuses',
    ],
    benefit: 'Benefit: Reliable early warning and safer premises.',
    accentHex: '#F87171',
    gradientClass: 'bg-[linear-gradient(155deg,#C8382B_0%,#84201C_55%,#2B0B0D_100%)]',
    glowColor: 'rgba(220, 38, 38, 0.34)',
    renderIcon: (className) => (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M18 30 A14 14 0 0 1 46 30 C46 40 51 45 54 48 H10 C13 45 18 40 18 30 Z" />
        <path d="M26 53 A6 6 0 0 0 38 53" />
      </svg>
    ),
  },
  {
    number: '04',
    collapsedLabel: 'Diesel Gen.',
    title: 'DG – Diesel Generators',
    subtitle: 'Standby DG Set Preventive Care, B-Check & AMF Support AMC',
    description:
      'Regular inspection, maintenance and repair of diesel generators over a set period.',
    elaboration:
      'Your diesel generator is the final safeguard during prolonged grid blackouts. Eagle GFS provides disciplined A-Check and B-Check preventive care covering lube oil, fuel filtration, radiator coolant health, cranking batteries, belts, and AMF auto-changeover panels so your DG set starts on the first crank and holds stable frequency under load.',
    scheduleLabel: 'Monthly No-Load / On-Load Check + Periodic B-Check',
    responseLabel: 'Priority Breakdown Support & Spares Supply',
    scope: [
      'Oil, filter & coolant service',
      'Fuel system checks',
      'Battery & starter testing',
      'Periodic load-run tests',
    ],
    detailedChecklist: [
      'Engine lube oil viscosity inspection, top-up & spin-on filter replacement',
      'Primary/secondary diesel fuel filter & water-separator draining',
      'Radiator fin cleaning, coolant DCA level check & hose clamp tightening',
      'Cranking battery specific gravity, charger alternator & starter motor test',
      'AMF control panel auto-start relay, RPM, frequency & voltage stability check',
      'Exhaust canopy acoustic insulation & silencer leak inspection',
    ],
    contractDeliverables: [
      'Scheduled running-hour & B-Check service logbook updates',
      'Genuine engine oil, air/fuel filters & coolant consumables supply',
      'No-load & on-load trial run verification with voltage/Hz readings',
      'Urgent no-start troubleshooting support when standby power is needed',
    ],
    idealFacilities: [
      'Manufacturing Plants & Industrial Sheds',
      'Commercial Business Parks',
      'Hospitals & Cold-Chain Facilities',
      'Large Residential & Hotel Properties',
    ],
    benefit: 'Benefit: Dependable standby power when the grid fails.',
    accentHex: '#34D399',
    gradientClass: 'bg-[linear-gradient(155deg,#128E68_0%,#0B5E45_55%,#06261E_100%)]',
    glowColor: 'rgba(16, 185, 129, 0.32)',
    renderIcon: (className) => (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="13" y="11" width="26" height="42" rx="3" />
        <line x1="9" y1="53" x2="43" y2="53" />
        <rect x="19" y="18" width="14" height="11" rx="1.5" />
        <path d="M39 22 H46 C49 22 50 24 50 28 V42 A4 4 0 0 1 42 42 V36 H39" />
      </svg>
    ),
  },
  {
    number: '05',
    collapsedLabel: 'Electrical Panels',
    title: 'Electrical Panels',
    subtitle: 'LT Panels, PCC, MCC, APFC & Distribution Board Safety AMC',
    description:
      'Distributes and controls power supply to electrical equipment safely and reliably.',
    elaboration:
      'Overheating busbars, loose lugs, worn contactors, and degraded APFC capacitors inside LT panels silently cause phase failures and fire hazards. Eagle GFS engineers execute structured shut-down and live thermal inspections—retorquing busbar joints, testing ACB/MCCB trips, checking earth pit resistance, and balancing phase loads cleanly.',
    scheduleLabel: 'Monthly Thermal / Load Audit + Quarterly Panel Service',
    responseLabel: 'LOTO-Compliant Certified Electrical Team',
    scope: [
      'Heat & load checks',
      'Breaker & contactor testing',
      'Terminal tightening & cleaning',
      'Earthing & insulation checks',
    ],
    detailedChecklist: [
      'Infrared/thermal hotspot scanning on busbars, lugs & feeder cables',
      'ACB, MCCB, MCB, RCCB & contactor mechanical + trip verification',
      'Planned power-off panel vacuum cleaning & terminal lug re-torquing',
      'Phase-wise current load balancing & neutral voltage drop inspection',
      'APFC capacitor bank & power factor relay stage verification',
      'Earth pit resistance testing & danger/circuit label standardization',
    ],
    contractDeliverables: [
      'Panel-wise load, voltage, power factor & earthing test report',
      'Strict Lock-Out / Tag-Out (LOTO) safe maintenance execution',
      'Compatible Schneider, L&T, ABB & Siemens switchgear spares support',
      'Fast emergency breakdown attendance for feeder/breaker trips',
    ],
    idealFacilities: [
      'Industrial Factories & Workshops',
      'IT Campuses & Corporate Towers',
      'Shopping Complexes & Hotels',
      'Institutions & Warehouses',
    ],
    benefit: 'Benefit: Safe, stable power distribution.',
    accentHex: '#A78BFA',
    gradientClass: 'bg-[linear-gradient(155deg,#5E3EC4_0%,#3D268A_55%,#180F3A_100%)]',
    glowColor: 'rgba(139, 92, 246, 0.36)',
    renderIcon: (className) => (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="11" y="11" width="42" height="42" rx="2" />
        <line x1="27" y1="11" x2="27" y2="53" />
        <line x1="27" y1="25" x2="53" y2="25" />
        <line x1="27" y1="39" x2="53" y2="39" />
      </svg>
    ),
  },
];

const TICKER_ITEMS = [
  'EXTENDED EQUIPMENT LIFE',
  'FASTER SERVICE',
  'IMPROVE MAINT. PLANNING',
  'MEASURE PERFORMANCE',
  'STANDARD SERVICE',
  'REDUCE DOWNTIME',
] as const;

export interface Amc3DAccordionShowcaseProps {
  selectedIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export function Amc3DAccordionShowcase({
  selectedIndex: controlledSelectedIndex,
  onSelectIndex,
}: Amc3DAccordionShowcaseProps = {}) {
  const { content } = useSiteContent();
  const resolvedPillars = AMC_PILLARS.map((base, idx) => {
    const edited = content.amcPillars?.[idx];
    if (!edited) return base;
    return {
      ...base,
      collapsedLabel: edited.collapsedLabel || base.collapsedLabel,
      title: edited.title || base.title,
      subtitle: edited.subtitle || base.subtitle,
      description: edited.description || base.description,
      elaboration: edited.elaboration || base.elaboration,
      scheduleLabel: edited.scheduleLabel || base.scheduleLabel,
      responseLabel: edited.responseLabel || base.responseLabel,
      scope:
        edited.scope.length >= 4
          ? ([edited.scope[0], edited.scope[1], edited.scope[2], edited.scope[3]] as const)
          : base.scope,
      benefit: edited.benefit || base.benefit,
    };
  });
  const [activeIndex, setActiveIndex] = useState(controlledSelectedIndex ?? 0);
  const [uncontrolledSelectedIndex, setUncontrolledSelectedIndex] = useState(0);
  const selectedIndex = controlledSelectedIndex ?? uncontrolledSelectedIndex;
  const elaborationRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRotateX = useSpring(tiltX, { stiffness: 170, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 170, damping: 24 });
  const smoothSpotX = useSpring(spotX, { stiffness: 200, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 200, damping: 26 });

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(245, 224, 142, 0.18), transparent 68%)`;

  const selectedPillar = resolvedPillars[selectedIndex] ?? resolvedPillars[0];
  const selectedPhotoSrc = AMC_PILLAR_PHOTOS[selectedIndex] ?? AMC_PILLAR_PHOTOS[0];
  const selectedPhotoAlt = AMC_PILLAR_PHOTO_ALT[selectedIndex] ?? selectedPillar.subtitle;

  const handleSelectPillar = (idx: number, scrollToPanel = false) => {
    setActiveIndex(idx);
    if (controlledSelectedIndex === undefined) {
      setUncontrolledSelectedIndex(idx);
    }
    onSelectIndex?.(idx);
    if (scrollToPanel && elaborationRef.current) {
      elaborationRef.current.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - ry) * 3.8);
    tiltY.set((rx - 0.5) * 4.5);
    spotX.set(rx * 100);
    spotY.set(ry * 100);
  };

  const handleStageMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    spotX.set(50);
    spotY.set(50);
  };

  return (
    <section className="relative overflow-hidden border-y border-[#D4AF37]/40 bg-[radial-gradient(circle_at_15%_15%,#1C3258_0%,#0B1628_62%,#070F1C_100%)] pt-10 pb-0 text-white sm:pt-14">
      <CorporateSectionBackdrop
        imageSrc={selectedPhotoSrc}
        tone="navy"
        priority
        dataPageBg="amc-hero"
      />
      <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Animated Top Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end"
        >
          <div>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#111E33]/90 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#F5E08E] uppercase shadow-[0_0_20px_rgba(212,175,55,0.16)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our AMC Services</span>
            </motion.span>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]"
            >
              Annual Maintenance{' '}
              <span className="animate-eg-shimmer eg-gold-text">Contract</span>
            </motion.h1>

            <div className="relative mt-3 h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full rounded-full bg-[linear-gradient(90deg,#F5E08E_0%,#D4AF37_65%,transparent_100%)]"
              />
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.85),transparent)]"
                />
              )}
            </div>

            <p className="mt-2.5 text-sm text-slate-300 sm:text-[15px]">
              Click any AMC service card below to view full preventive care details on this page
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#111E33]/90 px-3.5 py-1.5 text-xs font-bold text-[#F5E08E]">
            <motion.span
              animate={prefersReduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 rounded-full bg-[#F5E08E]"
              aria-hidden="true"
            />
            Showing {selectedPillar.number} · {selectedPillar.title}
          </span>
        </motion.div>

        {/* 3D Interactive Horizontal Expanding Deck (Desktop) + Stacked Accordion (Mobile) */}
        <div
          style={{ perspective: 1500 }}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative"
        >
          <motion.div
            style={
              enable3D
                ? {
                    rotateX: smoothRotateX,
                    rotateY: smoothRotateY,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="relative flex flex-col gap-3.5 lg:h-[420px] lg:flex-row lg:items-stretch lg:gap-3"
          >
            {resolvedPillars.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              const isSelected = idx === selectedIndex;
              const offsetFromActive = idx - activeIndex;
              const cardRotateY =
                !prefersReduced && !isActive ? (offsetFromActive > 0 ? -6 : 6) : 0;

              return (
                <div
                  key={pillar.number}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-pressed={isSelected}
                  aria-label={`${pillar.number} ${pillar.title}`}
                  onClick={() => handleSelectPillar(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') {
                      setActiveIndex(idx);
                    }
                  }}
                  onFocus={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPillar(idx);
                    }
                  }}
                  style={{
                    transform: prefersReduced
                      ? undefined
                      : `translateZ(${isActive ? 22 : 4}px) rotateY(${cardRotateY}deg) scale(${isActive ? 1 : 0.99})`,
                    transformStyle: 'preserve-3d',
                    boxShadow: isActive
                      ? `0 26px 56px rgba(0,0,0,0.52), 0 0 38px ${pillar.glowColor}`
                      : '0 14px 28px rgba(0,0,0,0.36)',
                  }}
                  className={cn(
                    'group relative cursor-pointer overflow-hidden rounded-[22px] border transition-[flex-grow,transform,box-shadow,border-color,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E08E]',
                    pillar.gradientClass,
                    isActive
                      ? 'z-20 border-white/45 lg:flex-[5.4]'
                      : isSelected
                        ? 'z-10 border-[#F5E08E]/75 hover:brightness-110 lg:flex-[0.95]'
                        : 'z-10 border-white/25 hover:border-white/60 hover:brightness-110 lg:flex-[0.95]',
                  )}
                >
                  {/* Specular cursor shimmer */}
                  {enable3D && isActive && (
                    <motion.div
                      aria-hidden="true"
                      style={{ background: spotlight }}
                      className="pointer-events-none absolute inset-0"
                    />
                  )}

                  {/* Top glossy highlight rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  />

                  {/* Giant faint watermark vector inside card */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute text-white/[0.11] transition-transform duration-700',
                      isActive
                        ? '-right-8 -bottom-10 h-64 w-64 group-hover:scale-105 sm:h-72 sm:w-72'
                        : 'right-1/2 bottom-6 h-44 w-44 translate-x-1/2',
                    )}
                  >
                    {pillar.renderIcon('h-full w-full')}
                  </div>

                  {/* Active Expanded Layout */}
                  {isActive ? (
                    <motion.div
                      key={`active-${pillar.number}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className="text-2xl font-black tracking-tight text-white/95 sm:text-[28px]">
                                {pillar.number}
                              </span>
                            </div>
                            <h3 className="mt-2 font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-white sm:text-[34px]">
                              {pillar.title}
                            </h3>
                          </div>
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-xs sm:h-14 sm:w-14">
                            {pillar.renderIcon('h-7 w-7 sm:h-8 sm:w-8')}
                          </span>
                        </div>

                        <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed font-medium text-white/90 sm:text-[15.5px]">
                          {pillar.description}
                        </p>

                        <div className="mt-5">
                          <span className="block text-[11px] font-extrabold tracking-[0.22em] text-[#F5E08E] uppercase">
                            Scope of Service
                          </span>
                          <div className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                            {pillar.scope.map((item) => (
                              <div key={item} className="flex items-start gap-2 text-sm font-semibold text-white">
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E08E]"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-full border-l-4 border-l-[#F5E08E] bg-black/40 px-4 py-2 text-xs font-bold text-white backdrop-blur-xs sm:text-[13.5px]">
                          {pillar.benefit}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectPillar(idx, true);
                          }}
                          className="eg-btn-gold inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-extrabold text-[#182B49] shadow-md transition-transform hover:scale-105"
                        >
                          <span>{isSelected ? 'Read Full AMC Details' : 'Elaborate This Service'}</span>
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* Collapsed Card View (Horizontal Strip on Mobile, Vertical Spine on Desktop) */
                    <div className="relative z-10 flex h-full items-center justify-between gap-3 px-5 py-4 lg:flex-col lg:justify-between lg:px-3 lg:py-6">
                      <div className="flex items-center gap-3 lg:flex-col">
                        <span className="text-xl font-black text-white/95 sm:text-2xl">
                          {pillar.number}
                        </span>
                        <span className="text-white/95 lg:mt-2">
                          {pillar.renderIcon('h-6 w-6 sm:h-7 sm:w-7')}
                        </span>
                      </div>

                      <span className="font-[var(--font-heading)] text-base font-extrabold tracking-wide text-white lg:mb-3 lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-[18px]">
                        {pillar.collapsedLabel}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Running Gold Benefits Marquee */}
      <div className="relative mt-8 overflow-hidden border-y border-white/10 bg-[#08101E]/80 py-3">
        <div
          style={{ animationDuration: '42s' }}
          className="animate-eg-marquee-brands flex w-max items-center gap-8"
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              aria-hidden={idx >= TICKER_ITEMS.length ? true : undefined}
              className="flex items-center gap-8 text-xs font-extrabold tracking-[0.18em] text-[#F5E08E] uppercase sm:text-[13px]"
            >
              <span>{item}</span>
              <span className="text-[#D4AF37]" aria-hidden="true">
                ◆
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Single-Page Elaborated AMC Service Breakdown (Light Surface, updates in-place on click without leaving /amc-services) */}
      <div
        id="amc-service-elaboration"
        ref={elaborationRef}
        className="relative scroll-mt-24 overflow-hidden border-t border-[#D4AF37]/30 bg-[linear-gradient(180deg,rgba(250,248,242,0.86)_0%,rgba(255,255,255,0.88)_100%)] py-9 text-[#182B49] sm:py-12 dark:bg-[#0D1627]/86 dark:text-white"
      >
        <CorporateSectionBackdrop
          imageSrc={gfsBgGlassOperationsImg}
          tone="muted"
          dataPageBg="amc-elaboration"
        />
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <motion.article
            key={`elaboration-${selectedPillar.number}`}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[24px] border border-[#D4AF37]/45 bg-[#FFFFFF] p-6 text-[#182B49] shadow-[0_18px_48px_rgba(24,43,73,0.08)] sm:p-8 lg:p-10 dark:bg-[#141E30] dark:text-white"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
              style={{
                background: `linear-gradient(90deg, ${selectedPillar.accentHex}, #D4AF37, transparent)`,
              }}
              aria-hidden="true"
            />

            {/* Header Row */}
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center dark:border-white/12">
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/25 text-white shadow-md sm:h-16 sm:w-16',
                    selectedPillar.gradientClass,
                  )}
                >
                  {selectedPillar.renderIcon('h-8 w-8')}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#D4AF37]/60 bg-[#FFF8E1] px-3 py-0.5 text-[11px] font-extrabold tracking-[0.16em] text-[#8A6811] uppercase dark:bg-[#182B49] dark:text-[#F5E08E]">
                      AMC Service {selectedPillar.number}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {selectedPillar.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-[#182B49] sm:text-3xl dark:text-white">
                    {selectedPillar.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#FFFDF6] px-3.5 py-2 text-xs font-semibold text-[#182B49] dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                  <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#9A7412] dark:text-[#F5E08E]" aria-hidden="true" />
                  <span>{selectedPillar.scheduleLabel}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#FFFDF6] px-3.5 py-2 text-xs font-semibold text-[#182B49] dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                  <Clock className="h-4 w-4 shrink-0 text-[#9A7412] dark:text-[#F5E08E]" aria-hidden="true" />
                  <span>{selectedPillar.responseLabel}</span>
                </div>
              </div>
            </div>

            {/* Elaborated Narrative + Structured Columns */}
            <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
                  {selectedPillar.elaboration}
                </p>
              </div>
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-slate-100 shadow-[0_10px_28px_rgba(24,43,73,0.1)] dark:bg-[#0B1628]">
                  <img
                    src={selectedPhotoSrc}
                    alt={selectedPhotoAlt}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Technical Maintenance Checklist */}
              <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFD] p-5 lg:col-span-7 dark:border-white/12 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-[#9A7412] uppercase dark:text-[#F5E08E]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>Preventive Maintenance &amp; Inspection Checklist</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedPillar.detailedChecklist.map((task) => (
                    <div
                      key={task}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-snug text-[#182B49] shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-[#0B1628]/75 dark:text-slate-100"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B] dark:text-[#F5E08E]"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables + Ideal Properties */}
              <div className="flex flex-col gap-5 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFD] p-5 dark:border-white/12 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-[#9A7412] uppercase dark:text-[#F5E08E]">
                    <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                    <span>Included in Eagle GFS AMC</span>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {selectedPillar.contractDeliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B] dark:text-[#D4AF37]"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFD] p-5 dark:border-white/12 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-[#9A7412] uppercase dark:text-[#F5E08E]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>Suitable For</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedPillar.idealFacilities.map((facility) => (
                      <span
                        key={facility}
                        className="rounded-full border border-[#D4AF37]/45 bg-[#FFFDF5] px-3 py-1 text-xs font-semibold text-[#182B49] dark:border-white/18 dark:bg-[#182B49]/90 dark:text-white"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Benefit + Optional Quote CTA */}
            <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center dark:border-white/12">
              <div className="inline-flex items-center rounded-full border-l-4 border-l-[#D4AF37] bg-[#FFF8E1] px-4 py-2 text-xs font-bold text-[#182B49] sm:text-sm dark:border-l-[#F5E08E] dark:bg-black/40 dark:text-white">
                {selectedPillar.benefit}
              </div>

              <Link
                to={ROUTES.CONTACT}
                className="eg-btn-gold inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-extrabold text-[#182B49] shadow-md transition-transform hover:scale-105 sm:text-sm"
              >
                <span>Request {selectedPillar.collapsedLabel} AMC Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </div>

        {/* Unique Midnight Petrol-Teal & Amber-Gold Preventive AMC Control-Room Pipeline */}
        <PreventiveAmcPipelineSection />
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { gfsBgLobbyNavyImg } from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { cn } from '@/utils/cn';

type RegionZone = 'south' | 'west' | 'north';

interface StateTheme {
  gradientBg: string;
  topBar: string;
  labelText: string;
  badgeBg: string;
  dot: string;
  dotGlow: string;
  dash: string;
  idleBorder: string;
  activeBorder: string;
  orbBg: string;
  watermarkActive: string;
}

interface StatePresence {
  id: string;
  region: RegionZone;
  regionLabel: string;
  state: string;
  isHq?: boolean;
  cities: { name: string; primary?: boolean }[];
  countLabel: string;
  theme: StateTheme;
}

const REACH_STATES: readonly StatePresence[] = [
  {
    id: 'karnataka',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Karnataka',
    isHq: true,
    cities: [
      { name: 'Bengaluru (HQ)', primary: true },
      { name: 'Mysore' },
      { name: 'Mangalore' },
    ],
    countLabel: '03',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(245,224,142,0.22),transparent_52%),linear-gradient(155deg,rgba(49,40,22,0.72)_0%,rgba(16,26,46,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#D4AF37] via-[#F5E08E] to-[#F59E0B]',
      labelText: 'text-[#F5E08E]',
      badgeBg: 'bg-gradient-to-r from-[#D4AF37] to-[#F5E08E] text-[#111E33]',
      dot: 'bg-[#F5E08E]',
      dotGlow: 'shadow-[0_0_8px_rgba(245,224,142,0.85)]',
      dash: 'bg-gradient-to-r from-[#D4AF37] to-[#F5E08E]',
      idleBorder: 'border-[#D4AF37]/30 hover:border-[#F5E08E]/75',
      activeBorder:
        'border-[#F5E08E] shadow-[0_18px_40px_rgba(212,175,55,0.28),0_0_28px_rgba(245,224,142,0.2)]',
      orbBg: 'bg-[#D4AF37]/25',
      watermarkActive: 'text-[#F5E08E]/30',
    },
  },
  {
    id: 'tamil-nadu',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Tamil Nadu',
    cities: [
      { name: 'Chennai' },
      { name: 'Coimbatore' },
      { name: 'Trichy' },
      { name: 'Tirunelveli' },
    ],
    countLabel: '04',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(56,189,248,0.24),transparent_52%),linear-gradient(155deg,rgba(21,54,88,0.78)_0%,rgba(13,25,48,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#818CF8]',
      labelText: 'text-[#7DD3FC]',
      badgeBg: 'bg-[#38BDF8] text-[#0B1628]',
      dot: 'bg-[#38BDF8]',
      dotGlow: 'shadow-[0_0_8px_rgba(56,189,248,0.85)]',
      dash: 'bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8]',
      idleBorder: 'border-[#38BDF8]/30 hover:border-[#38BDF8]/80',
      activeBorder:
        'border-[#38BDF8] shadow-[0_18px_40px_rgba(14,165,233,0.28),0_0_28px_rgba(56,189,248,0.22)]',
      orbBg: 'bg-[#38BDF8]/25',
      watermarkActive: 'text-[#38BDF8]/30',
    },
  },
  {
    id: 'kerala',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Kerala',
    cities: [{ name: 'Cochin' }, { name: 'Tiruvandrum' }],
    countLabel: '02',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(52,211,153,0.24),transparent_52%),linear-gradient(155deg,rgba(16,64,54,0.78)_0%,rgba(11,26,38,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#059669] via-[#34D399] to-[#A7F3D0]',
      labelText: 'text-[#6EE7B7]',
      badgeBg: 'bg-[#34D399] text-[#0B1628]',
      dot: 'bg-[#34D399]',
      dotGlow: 'shadow-[0_0_8px_rgba(52,211,153,0.85)]',
      dash: 'bg-gradient-to-r from-[#10B981] to-[#6EE7B7]',
      idleBorder: 'border-[#34D399]/30 hover:border-[#34D399]/80',
      activeBorder:
        'border-[#34D399] shadow-[0_18px_40px_rgba(16,185,129,0.28),0_0_28px_rgba(52,211,153,0.22)]',
      orbBg: 'bg-[#10B981]/25',
      watermarkActive: 'text-[#34D399]/30',
    },
  },
  {
    id: 'telangana',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Telangana',
    cities: [{ name: 'Hyderabad' }],
    countLabel: '01',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(192,132,252,0.24),transparent_52%),linear-gradient(155deg,rgba(54,32,88,0.78)_0%,rgba(17,22,48,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#9333EA] via-[#C084FC] to-[#F472B6]',
      labelText: 'text-[#D8B4FE]',
      badgeBg: 'bg-[#C084FC] text-[#111E33]',
      dot: 'bg-[#C084FC]',
      dotGlow: 'shadow-[0_0_8px_rgba(192,132,252,0.85)]',
      dash: 'bg-gradient-to-r from-[#A855F7] to-[#E879F9]',
      idleBorder: 'border-[#C084FC]/30 hover:border-[#C084FC]/80',
      activeBorder:
        'border-[#C084FC] shadow-[0_18px_40px_rgba(168,85,247,0.28),0_0_28px_rgba(192,132,252,0.22)]',
      orbBg: 'bg-[#A855F7]/25',
      watermarkActive: 'text-[#C084FC]/30',
    },
  },
  {
    id: 'andhra-pradesh',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Andhra Pradesh',
    cities: [{ name: 'Vijayawada' }, { name: 'Bhimavaram' }],
    countLabel: '02',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(251,113,133,0.24),transparent_52%),linear-gradient(155deg,rgba(78,28,48,0.78)_0%,rgba(18,22,44,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-[#FDBA74]',
      labelText: 'text-[#FDA4AF]',
      badgeBg: 'bg-[#FB7185] text-[#111E33]',
      dot: 'bg-[#FB7185]',
      dotGlow: 'shadow-[0_0_8px_rgba(251,113,133,0.85)]',
      dash: 'bg-gradient-to-r from-[#F43F5E] to-[#FB923C]',
      idleBorder: 'border-[#FB7185]/30 hover:border-[#FB7185]/80',
      activeBorder:
        'border-[#FB7185] shadow-[0_18px_40px_rgba(244,63,94,0.28),0_0_28px_rgba(251,113,133,0.22)]',
      orbBg: 'bg-[#F43F5E]/25',
      watermarkActive: 'text-[#FB7185]/30',
    },
  },
  {
    id: 'puducherry',
    region: 'south',
    regionLabel: 'South INDIA',
    state: 'Puducherry',
    cities: [{ name: 'Pondicherry' }],
    countLabel: '01',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(45,212,191,0.24),transparent_52%),linear-gradient(155deg,rgba(18,66,76,0.78)_0%,rgba(12,25,44,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#0D9488] via-[#2DD4BF] to-[#67E8F9]',
      labelText: 'text-[#5EEAD4]',
      badgeBg: 'bg-[#2DD4BF] text-[#0B1628]',
      dot: 'bg-[#2DD4BF]',
      dotGlow: 'shadow-[0_0_8px_rgba(45,212,191,0.85)]',
      dash: 'bg-gradient-to-r from-[#14B8A6] to-[#67E8F9]',
      idleBorder: 'border-[#2DD4BF]/30 hover:border-[#2DD4BF]/80',
      activeBorder:
        'border-[#2DD4BF] shadow-[0_18px_40px_rgba(20,184,166,0.28),0_0_28px_rgba(45,212,191,0.22)]',
      orbBg: 'bg-[#14B8A6]/25',
      watermarkActive: 'text-[#2DD4BF]/30',
    },
  },
  {
    id: 'maharashtra',
    region: 'west',
    regionLabel: 'West INDIA',
    state: 'Maharashtra',
    cities: [{ name: 'Mumbai' }, { name: 'Pune' }],
    countLabel: '02',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(96,165,250,0.26),transparent_52%),linear-gradient(155deg,rgba(26,48,96,0.8)_0%,rgba(13,22,46,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#A5B4FC]',
      labelText: 'text-[#93C5FD]',
      badgeBg: 'bg-[#60A5FA] text-[#0B1628]',
      dot: 'bg-[#60A5FA]',
      dotGlow: 'shadow-[0_0_8px_rgba(96,165,250,0.85)]',
      dash: 'bg-gradient-to-r from-[#3B82F6] to-[#93C5FD]',
      idleBorder: 'border-[#60A5FA]/35 hover:border-[#60A5FA]/85',
      activeBorder:
        'border-[#60A5FA] shadow-[0_18px_40px_rgba(59,130,246,0.3),0_0_28px_rgba(96,165,250,0.24)]',
      orbBg: 'bg-[#3B82F6]/25',
      watermarkActive: 'text-[#60A5FA]/32',
    },
  },
  {
    id: 'delhi-ncr',
    region: 'north',
    regionLabel: 'North INDIA',
    state: 'Delhi – National Capital Region',
    cities: [{ name: 'Delhi – National Capital Region (NCR)' }],
    countLabel: '01',
    theme: {
      gradientBg:
        'bg-[radial-gradient(circle_at_90%_12%,rgba(251,191,36,0.22),transparent_52%),linear-gradient(155deg,rgba(22,68,52,0.8)_0%,rgba(11,24,38,0.96)_100%)]',
      topBar: 'bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#FBBF24]',
      labelText: 'text-[#6EE7B7]',
      badgeBg: 'bg-[#34D399] text-[#0B1628]',
      dot: 'bg-[#34D399]',
      dotGlow: 'shadow-[0_0_8px_rgba(52,211,153,0.85)]',
      dash: 'bg-gradient-to-r from-[#10B981] to-[#FBBF24]',
      idleBorder: 'border-[#34D399]/35 hover:border-[#34D399]/85',
      activeBorder:
        'border-[#34D399] shadow-[0_18px_40px_rgba(16,185,129,0.28),0_0_28px_rgba(52,211,153,0.24)]',
      orbBg: 'bg-[#10B981]/25',
      watermarkActive: 'text-[#34D399]/32',
    },
  },
];

/**
 * Interactive "Our Reach & Presence" regional grid displaying vibrant
 * color-themed state cards, motion hover/scroll animations, HQ distinction,
 * and regional distribution summary on the About page.
 */
export function ReachPresenceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden border-y border-[#D4AF37]/35 bg-[radial-gradient(circle_at_12%_18%,#1B3156_0%,#0B1628_65%,#070F1C_100%)] py-12 text-white sm:py-16">
      <CorporateSectionBackdrop
        imageSrc={gfsBgLobbyNavyImg}
        tone="navy"
        dataPageBg="about-reach"
      />
      <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />

      {/* Subtle Animated Aurora Ambient Color Glows */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[#D4AF37]/14 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 24, 0], y: [0, 18, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A855F7]/10 blur-3xl"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Reach &amp; Presence
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-[15.5px]">
              17 cities across 9+ states — one consistent standard of service
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#F5E08E] backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pan-India Execution Network</span>
          </span>
        </motion.div>

        {/* 8-State Multi-Color Animated Interactive Card Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REACH_STATES.map((item, idx) => {
            const { theme } = item;
            const isActive = idx === activeIndex;

            return (
              <motion.div
                key={item.id}
                role="button"
                tabIndex={0}
                initial={prefersReduced ? undefined : { opacity: 0, y: 20, scale: 0.97 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReduced ? 0 : idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -5, scale: 1.015 }}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-pressed={isActive}
                className={cn(
                  'group relative flex min-h-[196px] cursor-pointer flex-col justify-between overflow-hidden rounded-[16px] border p-5 text-left transition-all duration-300 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E08E]',
                  theme.gradientBg,
                  isActive ? theme.activeBorder : theme.idleBorder,
                )}
              >
                {/* Top Colored Gradient Bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 top-0 transition-all duration-300',
                    isActive ? 'h-[4.5px]' : 'h-[3.5px]',
                    theme.topBar,
                  )}
                />

                {/* Soft Colored Aurora Corner Orb */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl transition-all duration-500',
                    theme.orbBg,
                    isActive ? 'scale-125 opacity-95' : 'opacity-45 group-hover:opacity-80',
                  )}
                />

                {/* Sweeping Light Sheen on Active/Hover */}
                {!prefersReduced && (
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ x: isActive ? '220%' : '-120%' }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />
                )}

                {/* Faded State City Count Watermark */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute right-4 bottom-2 font-[var(--font-heading)] text-5xl leading-none font-black transition-all duration-300',
                    isActive
                      ? cn('scale-105', theme.watermarkActive)
                      : 'text-white/[0.09] group-hover:text-white/[0.16]',
                  )}
                >
                  {item.countLabel}
                </span>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'text-[11px] font-bold tracking-[0.14em] uppercase',
                        theme.labelText,
                      )}
                    >
                      {item.regionLabel}
                    </span>

                    {item.isHq && (
                      <motion.span
                        animate={
                          prefersReduced
                            ? undefined
                            : { scale: [1, 1.05, 1] }
                        }
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase shadow-sm',
                          theme.badgeBg,
                        )}
                      >
                        <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                        HEADQUARTERS
                      </motion.span>
                    )}
                  </div>

                  <h3 className="mt-2 font-[var(--font-heading)] text-xl font-extrabold text-white">
                    {item.state}
                  </h3>

                  <ul className="mt-2.5 space-y-1.5">
                    {item.cities.map((city) => (
                      <li
                        key={city.name}
                        className={cn(
                          'flex items-center gap-2 text-[13.5px]',
                          city.primary ? 'font-bold text-white' : 'text-slate-100',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300',
                            theme.dot,
                            theme.dotGlow,
                            isActive && 'scale-125',
                          )}
                        />
                        <span>{city.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Colored Animated City Count Bars */}
                <div className="relative z-10 mt-4 flex items-center gap-1.5 pt-2">
                  {item.cities.map((city) => (
                    <span
                      key={city.name}
                      aria-hidden="true"
                      className={cn(
                        'h-[4px] rounded-full transition-all duration-300',
                        isActive ? 'w-6 opacity-100' : 'w-4 opacity-80 group-hover:w-5',
                        theme.dash,
                      )}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Proportional Multi-Hue Regional Distribution Strip + Summary & Controls */}
        <div className="mt-8 space-y-4">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10 p-[1px]">
            <div
              className="h-full rounded-l-full bg-gradient-to-r from-[#D4AF37] via-[#F5E08E] to-[#38BDF8]"
              style={{ width: '81.25%' }}
            />
            <div
              className="h-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA]"
              style={{ width: '12.5%' }}
            />
            <div
              className="h-full rounded-r-full bg-gradient-to-r from-[#10B981] to-[#34D399]"
              style={{ width: '6.25%' }}
            />
          </div>

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Region City Totals */}
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                <span>
                  <strong className="text-white">13</strong> South India
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                <span>
                  <strong className="text-white">2</strong> West India
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>
                  <strong className="text-white">1</strong> North India
                </span>
              </span>
            </div>

            {/* HQ Tagline */}
            <p className="text-center text-xs font-medium text-[#D4AF37] sm:text-right sm:text-[13px]">
              Headquartered in Bengaluru · Serving every branch with one standard
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

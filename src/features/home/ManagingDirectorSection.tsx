import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Building2, Mail, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { useSiteContent } from '@/store/siteContentContext';

const AMBIENT_PARTICLES = [
  { left: '14%', top: '22%', delay: 0, dur: 6.5 },
  { left: '42%', top: '14%', delay: 1.2, dur: 7.2 },
  { left: '78%', top: '26%', delay: 0.7, dur: 6.8 },
  { left: '86%', top: '68%', delay: 1.9, dur: 7.6 },
  { left: '28%', top: '78%', delay: 0.4, dur: 7.0 },
] as const;

/**
 * Managing Director's Message section displayed on the About Us page,
 * pairing Navy & Metallic Gold styling with IntersectionObserver entrance,
 * 3D cursor tilt on desktop, and full reduced-motion/responsive support.
 */
export function ManagingDirectorSection() {
  const { content } = useSiteContent();
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLDivElement>(null);
  const founderCardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const disableContinuous = prefersReduced || isMobile;
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 200, damping: 22 });

  const handleFounderMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disableContinuous || !founderCardRef.current) return;
    const rect = founderCardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 12);
    tiltY.set((px - 0.5) * 12);
  };

  const handleFounderLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const easeOutCurve = [0.22, 1, 0.36, 1] as const;
  const durFactor = isMobile ? 0.65 : 1;

  return (
    <motion.div
      ref={sectionRef}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={isInView ? { opacity: 1 } : undefined}
      transition={{ duration: 0.6 * durFactor, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-[var(--radius-2xl)] border-2 border-[#D4AF37]/65 bg-[linear-gradient(135deg,#081326_0%,#11223E_55%,#0A172D_100%)] p-5 text-white shadow-[0_26px_64px_rgba(8,19,38,0.34)] sm:p-8 lg:p-10"
    >
      {/* Top Metallic Gold Border Sheen */}
      {!disableContinuous && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-110%', '220%'] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-0 left-0 h-[2.5px] w-1/3 bg-[linear-gradient(90deg,transparent_0%,#F7E7A1_50%,transparent_100%)] will-change-transform"
        />
      )}

      {/* Subtle Drifting Gold Ambient Particles */}
      {!disableContinuous &&
        AMBIENT_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ y: [0, -10, 0], opacity: [0.18, 0.5, 0.18] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: p.left, top: p.top }}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#F5E08E]/60 will-change-transform"
          />
        ))}

      {/* Corner Gold Architectural Brackets */}
      {(['top-3 left-3 border-t-2 border-l-2 rounded-tl-md',
        'top-3 right-3 border-t-2 border-r-2 rounded-tr-md',
        'bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md',
        'bottom-3 right-3 border-b-2 border-r-2 rounded-br-md'] as const).map((pos) => (
        <motion.span
          key={pos}
          aria-hidden="true"
          animate={disableContinuous ? undefined : { opacity: [0.45, 0.9, 0.45] }}
          transition={
            disableContinuous ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
          className={`pointer-events-none absolute h-5 w-5 border-[#D4AF37]/75 ${pos}`}
        />
      ))}

      <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left: Founder Portrait Card With 3D Cursor Tilt */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9 * durFactor, ease: easeOutCurve }}
          style={{ perspective: '1000px' }}
          className="mx-auto w-full max-w-[290px] lg:col-span-4 lg:max-w-none"
        >
          <div
            ref={founderCardRef}
            onMouseMove={handleFounderMove}
            onMouseLeave={handleFounderLeave}
            className="group/founder"
          >
            <motion.div
              style={
                disableContinuous
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              animate={disableContinuous ? undefined : { y: [0, -6, 0] }}
              transition={
                disableContinuous
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative w-full overflow-hidden rounded-[var(--radius-xl)] border-2 border-[#D4AF37] bg-[#081326] p-1.5 shadow-[0_24px_54px_rgba(0,0,0,0.58)] ring-1 ring-[#F5E08E]/35 transition-shadow duration-300 group-hover/founder:shadow-[0_32px_70px_rgba(212,175,55,0.28)] will-change-transform"
            >
              <div className="overflow-hidden rounded-[calc(var(--radius-xl)-4px)] border border-[#D4AF37]/45 bg-slate-900">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={content.photos.mdPortrait}
                    alt={`${content.mdSection.name}, ${content.mdSection.role} of ${content.brand.name}`}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/founder:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#D4AF37]/65 bg-[#071224]/88 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-[#F5E08E] uppercase backdrop-blur-xs">
                    {!disableContinuous && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ opacity: [0.22, 0.72, 0.22], scale: [0.95, 1.12, 0.95] }}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-2 w-2 rounded-full bg-[#F5E08E]"
                      />
                    )}
                    <span>Est. 2018</span>
                  </div>
                </div>

                <div className="bg-[linear-gradient(180deg,#0C1A32_0%,#081224_100%)] px-4 py-3.5 text-center">
                  <h3 className="text-lg font-extrabold tracking-tight text-white">
                    {content.mdSection.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-bold tracking-[0.16em] text-[#F5E08E] uppercase">
                    {content.mdSection.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Quote & Leadership Message */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 28 }}
          animate={isInView ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 0.75 * durFactor, delay: 0.2, ease: easeOutCurve }}
          className="lg:col-span-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#081326]/90 px-3.5 py-1 text-[11px] font-bold tracking-[0.15em] text-[#F5E08E] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Managing Director&rsquo;s Message</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10.5px] font-semibold tracking-wider text-slate-200 uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
              <span>Leadership Note</span>
            </span>
          </div>

          <div className="relative rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#09152B]/80 p-5 shadow-inner backdrop-blur-xs sm:p-7">
            <span
              aria-hidden="true"
              className="block font-serif text-4xl leading-none font-bold text-[#D4AF37]"
            >
              &ldquo;
            </span>

            <div className="mt-1 space-y-3 text-[15px] leading-relaxed italic text-slate-100 sm:text-[16.5px]">
              {content.mdSection.quoteParagraphs.map((line, idx) => (
                <motion.p
                  key={`${idx}-${line.slice(0, 20)}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.5 * durFactor,
                    delay: 0.35 + idx * 0.15,
                    ease: easeOutCurve,
                  }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#D4AF37]/25 pt-4">
              <p className="text-xs font-bold tracking-[0.14em] text-[#F5E08E] uppercase">
                &mdash; {content.mdSection.name}, Founder &amp; MD
              </p>
              <span
                aria-hidden="true"
                className="font-serif text-3xl leading-none font-bold text-[#D4AF37]"
              >
                &rdquo;
              </span>
            </div>
          </div>

          {/* Contact & Affiliation Pills */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55 * durFactor, delay: 0.8, ease: easeOutCurve }}
            className="mt-5 flex flex-wrap gap-2.5 text-xs"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0A172D] px-3.5 py-2 font-semibold text-[#F5E08E]">
              <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{content.brand.legalName}</span>
            </span>

            <a
              href={`mailto:${content.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-2 font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:text-[#F5E08E] hover:shadow-[0_4px_16px_rgba(212,175,55,0.25)]"
            >
              <Mail className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
              <span>{content.email}</span>
            </a>

            <a
              href={`tel:${content.phoneHref}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-2 font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:text-[#F5E08E] hover:shadow-[0_4px_16px_rgba(212,175,55,0.25)]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
              <span>{content.phone}</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

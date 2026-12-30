import { useReducedMotion } from 'framer-motion';
import { useSiteContent } from '@/store/siteContentContext';

const HERO_MARQUEE_ITEMS = [
  'Eagle GFS — Global Facility Solution Pvt. Ltd.',
  'Electrical, Plumbing & Washroom Sensor AMCs',
  'Carpentry, Painting, Civil & Fabrication',
  'Glass, Vinyl Film & Office Chair Care',
  'Commercial Material Supply Across 11 Categories',
];

/**
 * Clean corporate headline rendering immediately for instant LCP & screen-reader clarity,
 * accented with accessible high-contrast bronze-gold gradient and GPU ticker strip.
 */
export function AnimatedHeroTitle() {
  const prefersReducedMotion = useReducedMotion();
  const { content } = useSiteContent();

  return (
    <div className="mt-5">
      <h1 className="text-display tracking-tight text-[#182B49] dark:text-white">
        <span>{content.heroTitleLine1}</span>{' '}
        <span className="relative inline-block">
          <span className="bg-[linear-gradient(120deg,#705008_0%,#8A6305_50%,#705008_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(120deg,#D4AF37_0%,#F7E7A1_45%,#B8860B_80%,#D4AF37_100%)]">
            {content.heroTitleLine2}
          </span>
          <span
            aria-hidden="true"
            className="mt-2 block h-[3px] w-full rounded-full bg-[linear-gradient(90deg,#B8860B_0%,#F5E08E_50%,#B8860B_100%)]"
          />
        </span>
      </h1>

      {/* Continuous Horizontal Running Text Strip Seated Beside Image */}
      <div
        aria-hidden="true"
        className="mt-4 max-w-[490px] overflow-hidden rounded-full border border-[#D4AF37]/45 bg-white/95 py-1.5 shadow-xs [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] dark:bg-[#182B49]/95"
      >
        <div
          className={
            prefersReducedMotion
              ? 'flex flex-wrap gap-4 px-4 text-[12px] font-medium text-[#75540C] dark:text-[#F5E08E]'
              : 'animate-eg-marquee flex w-max items-center whitespace-nowrap text-[12px] font-semibold tracking-wide text-[#75540C] dark:text-[#F5E08E]'
          }
        >
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-3 pr-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

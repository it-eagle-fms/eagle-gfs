import { type MouseEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCT_ICON_MAP } from '@/constants/serviceIcons';
import { PRODUCT_PHOTO_MAP } from '@/constants/serviceMedia';
import { type ProductSupplyCategory } from '@/constants/servicesData';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { getProductRoute } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import { cn } from '@/utils/cn';

interface MaterialsShowcaseProps {
  categories: ProductSupplyCategory[];
  mode: 'home' | 'products';
  selectedCategoryId?: string;
  onRequestQuote?: (category: ProductSupplyCategory) => void;
}

interface MaterialArchitecturalCardProps {
  idAnchor?: string;
  category: ProductSupplyCategory;
  photoSrc?: string;
  index: number;
  isHighlighted: boolean;
  onRequestQuote?: () => void;
  prefersReduced: boolean;
  canHover: boolean;
}

/**
 * Architectural rectangular material card matching ServiceArchitecturalCard design,
 * ordered cleanly with one reference photo per category.
 */
function MaterialArchitecturalCard({
  idAnchor,
  category,
  photoSrc,
  index,
  isHighlighted,
  onRequestQuote,
  prefersReduced,
  canHover,
}: MaterialArchitecturalCardProps) {
  const enable3D = canHover && !prefersReduced;
  const cardArticleRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 40, active: false });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 210, damping: 24 });

  const Icon = PRODUCT_ICON_MAP[category.id] ?? Package;
  const productUrl = getProductRoute(category.id);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 5.5);
    tiltY.set((px - 0.5) * 5.5);
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      ref={cardArticleRef}
      id={idAnchor}
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.52,
        delay: Math.min((index % 4) * 0.08, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full scroll-mt-24"
    >
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1050px' }}
        className="w-full"
      >
        <motion.div
          style={
            !enable3D
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          whileHover={!enable3D ? undefined : { y: -6 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[14px] border bg-[#FFFEFA] text-left transition-[border-color,box-shadow] duration-300 will-change-transform active:scale-[0.99] dark:bg-[#141A22]',
            isHighlighted
              ? 'border-[#C89D3C] shadow-[0_22px_48px_-12px_rgba(31,36,43,0.18),0_0_24px_rgba(200,157,60,0.22)] ring-1 ring-[#C89D3C]/45'
              : 'border-[#D6A52D]/35 shadow-[0_12px_30px_-14px_rgba(31,36,43,0.12)] group-hover:border-[#C89D3C] group-hover:shadow-[0_24px_50px_-12px_rgba(31,36,43,0.18),0_0_20px_rgba(200,157,60,0.16)]',
          )}
        >
          {/* Full-card clickable overlay so clicking anywhere on the card opens the material */}
          <Link
            to={productUrl}
            aria-label={`Open ${category.title}`}
            className="absolute inset-0 z-20 rounded-[14px] focus-visible:outline-2 focus-visible:outline-[#C89D3C]"
          />

          {/* Thin Metallic Gold Architectural Top Accent Line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-[0.35] bg-[linear-gradient(90deg,#8C6723_0%,#D6A52D_55%,#F3DFA2_100%)] transition-transform duration-500 ease-out group-hover:scale-x-100"
          />

          {/* Subtle Cursor Metallic Spotlight */}
          {enable3D && (
            <span
              aria-hidden="true"
              style={{
                background: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, rgba(214, 165, 45, 0.14), transparent 72%)`,
              }}
              className={cn(
                'pointer-events-none absolute inset-0 z-10 transition-opacity duration-300',
                glow.active ? 'opacity-100' : 'opacity-0',
              )}
            />
          )}

          {/* Clean Rectangular Reference Photo Container */}
          <div className="p-3 pb-0">
            <div className="relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[#C89D3C]/30 bg-[#1F242B]">
              {photoSrc ? (
                <img
                  src={photoSrc}
                  alt={`${category.title} — Eagle GFS material supply`}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              ) : null}

              {/* Soft Architectural Bottom Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent_0%,rgba(24,28,34,0.68)_100%)]"
              />

              {/* Hover / Touch / Keyboard Focus Reveal Chip */}
              <span className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-1.5 items-center gap-1 rounded-[6px] border border-[#D6A52D]/60 bg-[#1F242B]/88 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#F3DFA2] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-95">
                <span>Explore Material</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>

              {/* Architectural Rectangular Champagne Gold & Bronze Icon Badge */}
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#FFF4CE]/65 bg-[linear-gradient(135deg,#D6A52D_0%,#EBD38A_50%,#8C6723_100%)] text-[#1F242B] shadow-md transition-all duration-300 ease-out group-hover:scale-110 group-hover:rotate-6">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Crisp Rectangular Card Body */}
          <div className="relative z-10 flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4">
            <div>
              <h3 className="text-[17px] leading-snug font-bold tracking-tight text-[#1F242B] transition-colors duration-200 group-hover:text-[#8C6723] dark:text-white dark:group-hover:text-[#E5C56D]">
                {category.title}
              </h3>

              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5F6672] dark:text-slate-300">
                {category.tagline}
              </p>
            </div>

            {/* Minimalist Architectural Action Bar */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#C89D3C]/20 pt-3">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1F242B] transition-colors group-hover:text-[#8C6723] dark:text-[#E5C56D]">
                <span>Read More</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#8C6723] transition-transform duration-200 ease-out group-hover:translate-x-1.5 dark:text-[#E5C56D]"
                  aria-hidden="true"
                />
              </span>

              {onRequestQuote && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestQuote();
                  }}
                  className="relative z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#C89D3C]/30 bg-[#F8F6F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#5F6672] transition-all duration-200 hover:border-[#8C6723] hover:text-[#1F242B] dark:bg-white/[0.06] dark:text-slate-300 dark:hover:text-white"
                >
                  <span>Get Quote</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

/**
 * Ordered Materials Supply showcase (01–11) with one reference photo card per category
 * matching ServiceArchitecturalCard styling.
 */
export function MaterialsShowcase({
  categories,
  mode,
  selectedCategoryId,
  onRequestQuote,
}: MaterialsShowcaseProps) {
  const { content } = useSiteContent();
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  return (
    <div>
      {/* Unified Ordered Grid (01–11) — One Reference Photo Card Per Category */}
      <motion.div
        initial={{ opacity: 0.72, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Thin Metallic Gold Architectural Top Hairline */}
        <div
          className="mb-9 h-[1px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(200,157,60,0.45)_20%,rgba(140,103,35,0.55)_50%,rgba(200,157,60,0.45)_80%,transparent_100%)]"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-7">
          {categories.map((category, idx) => {
            const photoSrc =
              content.photos.products[category.id] ?? PRODUCT_PHOTO_MAP[category.id];
            const isHighlighted = selectedCategoryId === category.id;

            return (
              <MaterialArchitecturalCard
                key={category.id}
                idAnchor={mode === 'products' ? category.id : undefined}
                category={category}
                photoSrc={photoSrc}
                index={idx}
                isHighlighted={isHighlighted}
                onRequestQuote={onRequestQuote ? () => onRequestQuote(category) : undefined}
                prefersReduced={prefersReduced}
                canHover={canHover}
              />
            );
          })}
        </div>

        {/* Thin Metallic Gold Architectural Bottom Hairline */}
        <div
          className="mt-10 h-[1px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(200,157,60,0.45)_20%,rgba(140,103,35,0.55)_50%,rgba(200,157,60,0.45)_80%,transparent_100%)]"
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}

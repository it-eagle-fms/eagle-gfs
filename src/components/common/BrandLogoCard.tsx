import { type ReactNode } from 'react';
import { ArrowRight, Package, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_SVGS_CONSUMABLES } from '@/components/common/brands/brandSvgsConsumables';
import { BRAND_SVGS_ELECTRONICS_PAINTS } from '@/components/common/brands/brandSvgsElectronicsAndPaints';
import { BRAND_SVGS_PLUMBING_TOOLS } from '@/components/common/brands/brandSvgsPlumbingAndTools';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { type BrandDefinition, getBrandsByIds } from '@/constants/materialBrands';
import { PRODUCT_SUPPLY_CATEGORIES } from '@/constants/servicesData';
import { getProductRoute, ROUTES } from '@/routes/paths';
import { cn } from '@/utils/cn';

const ELECTRICAL_SVG_BRANDS: Record<string, () => ReactNode> = {
  finolex: () => (
    <svg viewBox="0 0 150 40" className="h-8 w-full max-w-[122px]" role="img" aria-label="Finolex">
      <text
        x="75"
        y="26"
        textAnchor="middle"
        fill="#009FE3"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="-0.5"
      >
        Finolex
      </text>
    </svg>
  ),
  halonix: () => (
    <svg viewBox="0 0 170 40" className="h-8 w-full max-w-[136px]" role="img" aria-label="HALONIX">
      <text
        x="10"
        y="27"
        fill="#F25C24"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="0.5"
      >
        HAL
      </text>
      <g transform="translate(69, 20)" fill="#F25C24">
        <circle cx="0" cy="0" r="4" />
        <path d="M0,-10 L1.8,-5.5 L-1.8,-5.5 Z" />
        <path d="M0,10 L1.8,5.5 L-1.8,5.5 Z" />
        <path d="M-10,0 L-5.5,-1.8 L-5.5,1.8 Z" />
        <path d="M10,0 L5.5,-1.8 L5.5,1.8 Z" />
        <path d="M-7,-7 L-3.2,-4.6 L-4.6,-3.2 Z" />
        <path d="M7,-7 L4.6,-3.2 L3.2,-4.6 Z" />
        <path d="M-7,7 L-4.6,3.2 L-3.2,4.6 Z" />
        <path d="M7,7 L3.2,4.6 L4.6,3.2 Z" />
      </g>
      <text
        x="83"
        y="27"
        fill="#F25C24"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="0.5"
      >
        NIX
      </text>
    </svg>
  ),
  osram: () => (
    <svg viewBox="0 0 170 42" className="h-8 w-full max-w-[136px]" role="img" aria-label="OSRAM">
      <text
        x="14"
        y="28"
        fill="#D61F26"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="0.4"
      >
        OSRAM
      </text>
      <g transform="translate(142, 20)">
        <circle cx="0" cy="0" r="12.5" fill="#D61F26" />
        <path
          d="M-4.5,-2.5 A5,5 0 1,1 4.5,-2.5 C4.5,1 2.8,2.5 2.5,5 L-2.5,5 C-2.8,2.5 -4.5,1 -4.5,-2.5 Z"
          fill="#FFFFFF"
        />
        <rect x="-2.4" y="6.2" width="4.8" height="2.4" rx="0.8" fill="#FFFFFF" />
      </g>
    </svg>
  ),
  philips: () => (
    <svg viewBox="0 0 155 40" className="h-8 w-full max-w-[126px]" role="img" aria-label="PHILIPS">
      <text
        x="77.5"
        y="28"
        textAnchor="middle"
        fill="#0066CC"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="0.8"
      >
        PHILIPS
      </text>
    </svg>
  ),
  polycab: () => (
    <svg
      viewBox="0 0 170 48"
      className="h-10 w-full max-w-[136px]"
      role="img"
      aria-label="POLYCAB Connection Zindagi Ka"
    >
      <g transform="translate(22, 20)">
        <circle cx="0" cy="0" r="12.5" fill="#E31E24" />
        <path
          d="M-5.5,-3 A6.2,6.2 0 1,0 5.5,-3"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line x1="0" y1="-7.2" x2="0" y2="0.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      <text
        x="42"
        y="28"
        fill="#E31E24"
        fontFamily="Arial Narrow, Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="25"
        letterSpacing="0.2"
      >
        POLYCAB
      </text>
      <text
        x="100"
        y="42"
        textAnchor="middle"
        fill="#334155"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="9.5"
      >
        Connection Zindagi Ka
      </text>
    </svg>
  ),
  'schneider-electric': () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[136px]" role="img" aria-label="Schneider Electric">
      <text
        x="85"
        y="22"
        textAnchor="middle"
        fill="#3DCD58"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.4"
      >
        Schneider
      </text>
      <g transform="translate(46, 29)">
        <rect x="0" y="0" width="12" height="12" rx="2" fill="#3DCD58" />
        <path
          d="M3.2,8.5 C3.2,9.8 8.8,9.8 8.8,7.2 C8.8,5.2 3.2,5.6 3.2,3.6 C3.2,1.8 8.8,1.8 8.8,3.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <text
        x="63"
        y="39.5"
        fill="#3DCD58"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="12.5"
        letterSpacing="0.5"
      >
        Electric
      </text>
    </svg>
  ),
  siemens: () => (
    <svg viewBox="0 0 160 40" className="h-8 w-full max-w-[128px]" role="img" aria-label="SIEMENS">
      <text
        x="80"
        y="27"
        textAnchor="middle"
        fill="#009999"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.2"
      >
        SIEMENS
      </text>
    </svg>
  ),
  'syska-led': () => (
    <svg viewBox="0 0 170 44" className="h-9 w-full max-w-[136px]" role="img" aria-label="SYSKA LED">
      <g transform="translate(20, 10)">
        <polygon points="0,0 13,6 4,14" fill="#16A34A" />
        <polygon points="13,6 18,16 4,14" fill="#0284C7" />
      </g>
      <text
        x="44"
        y="24"
        fill="#1E3A5F"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="0.3"
      >
        SYSKA
      </text>
      <text
        x="104"
        y="24"
        fill="#64748B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="600"
        fontSize="13.5"
      >
        LED
      </text>
      <text
        x="90"
        y="35"
        textAnchor="middle"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="600"
        fontSize="6.5"
        letterSpacing="0.9"
      >
        LIGHT YEARS AHEAD
      </text>
    </svg>
  ),
  hp: () => (
    <svg viewBox="0 0 80 48" className="h-10 w-16" role="img" aria-label="HP">
      <circle cx="40" cy="24" r="19" fill="#0096D6" />
      <text
        x="40"
        y="31"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="21"
      >
        hp
      </text>
    </svg>
  ),
};

const CUSTOM_SVG_BRANDS: Record<string, () => ReactNode> = {
  ...ELECTRICAL_SVG_BRANDS,
  ...BRAND_SVGS_ELECTRONICS_PAINTS,
  ...BRAND_SVGS_PLUMBING_TOOLS,
  ...BRAND_SVGS_CONSUMABLES,
};

function renderBrandContent(brand: BrandDefinition) {
  const customSvg = CUSTOM_SVG_BRANDS[brand.id];
  if (customSvg) {
    return customSvg();
  }

  if (brand.bgColor) {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <span
          style={{ backgroundColor: brand.bgColor, color: brand.textColor ?? '#FFFFFF' }}
          className={cn(
            'inline-flex items-center justify-center rounded-md px-3 py-1 text-[14px] font-black tracking-tight shadow-2xs',
            brand.uppercase && 'uppercase tracking-wide',
            brand.italic && 'italic',
          )}
        >
          {brand.name}
        </span>
        {brand.tagline && (
          <span
            style={{ color: brand.accentColor ?? brand.primaryColor }}
            className="mt-1 text-[9.5px] font-bold tracking-wider uppercase"
          >
            {brand.tagline}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span
        style={{ color: brand.primaryColor }}
        className={cn(
          'leading-tight font-black tracking-tight',
          brand.name.length > 12 ? 'text-[14px]' : 'text-[17px]',
          brand.uppercase && 'uppercase tracking-wide',
          brand.italic && 'italic',
        )}
      >
        {brand.name}
      </span>
      {brand.accentColor && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: brand.accentColor }}
          className="mt-1 h-[2.5px] w-9 rounded-full"
        />
      )}
      {brand.tagline && (
        <span className="mt-0.5 text-[9.5px] font-semibold tracking-wide text-slate-500">
          {brand.tagline}
        </span>
      )}
    </div>
  );
}

interface BrandLogoTileProps {
  brand: BrandDefinition;
  ariaHidden?: boolean;
  compact?: boolean;
}

export function BrandLogoTile({ brand, ariaHidden, compact = false }: BrandLogoTileProps) {
  return (
    <div
      aria-hidden={ariaHidden ? true : undefined}
      title={ariaHidden ? undefined : brand.name}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.24)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F5E08E]',
        compact
          ? 'h-[66px] w-[132px] px-3'
          : 'h-[86px] w-[156px] px-4 sm:h-[92px] sm:w-[172px]',
      )}
    >
      {renderBrandContent(brand)}
    </div>
  );
}

interface CategoryBrandShowcaseProps {
  title: string;
  subtitle?: string;
  brandIds: readonly string[];
  relatedMaterialIds?: readonly string[];
  actionTo?: string;
  actionLabel?: string;
  compact?: boolean;
  /** Scroll direction for the continuous marquee track */
  direction?: 'left' | 'right';
}

/**
 * Navy-and-gold Eagle GFS running marquee displaying the brochure partner brands
 * matched to a specific Material Supply Category or Facility Service Trade.
 */
export function CategoryBrandShowcase({
  title,
  subtitle,
  brandIds,
  relatedMaterialIds,
  actionTo = ROUTES.PRODUCTS,
  actionLabel = 'Browse Supply Categories',
  compact = false,
  direction = 'left',
}: CategoryBrandShowcaseProps) {
  const brands = getBrandsByIds(brandIds);
  if (brands.length === 0) return null;

  // Duplicate list enough times so the scrolling track stays seamless on wide monitors
  const trackBrands =
    brands.length < 7 ? [...brands, ...brands, ...brands, ...brands] : [...brands, ...brands];
  const durationSeconds = Math.max(36, Math.round(trackBrands.length * 2.25));

  const relatedMaterials = (relatedMaterialIds ?? [])
    .map((id) => PRODUCT_SUPPLY_CATEGORIES.find((cat) => cat.id === id))
    .filter((cat): cat is (typeof PRODUCT_SUPPLY_CATEGORIES)[number] => Boolean(cat));

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/55 bg-[linear-gradient(135deg,#0B1628_0%,#182B49_60%,#111E33_100%)] text-white shadow-[0_18px_44px_rgba(17,30,51,0.22)]',
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6',
      )}
    >
      <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />
      <ElectricalBackdrop variant="page" className="pointer-events-none opacity-10" />

      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#F5E08E] ring-1 ring-[#D4AF37]/50">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-body font-bold text-white">{title}</h3>
            </div>
            {subtitle && (
              <p className="text-xs text-slate-300">{subtitle}</p>
            )}
          </div>

          <Link
            to={actionTo}
            className="eg-gold-underline inline-flex items-center gap-1 text-xs font-bold text-[#F5E08E] transition-colors hover:text-white"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {relatedMaterials.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#F5E08E] uppercase">
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Supporting Materials:</span>
            </span>
            {relatedMaterials.map((mat) => (
              <Link
                key={mat.id}
                to={getProductRoute(mat.id)}
                className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-white transition-colors hover:border-[#F5E08E] hover:bg-[#D4AF37] hover:text-[#182B49]"
              >
                <span>{mat.title}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="group relative overflow-hidden py-1.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#111E33] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#111E33] to-transparent sm:w-14"
          />

          <div
            data-marquee-direction={direction}
            style={{ animationDuration: `${durationSeconds}s` }}
            className={`${
              direction === 'right'
                ? 'animate-eg-marquee-brands-reverse'
                : 'animate-eg-marquee-brands'
            } flex w-max items-center gap-4 group-hover:[animation-play-state:paused] sm:gap-6`}
          >
            {trackBrands.map((brand, idx) => (
              <BrandLogoTile
                key={`${brand.id}-${idx}`}
                brand={brand}
                ariaHidden={idx >= brands.length}
                compact={compact}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { Modal } from '@/components/ui';
import { cn } from '@/utils/cn';

interface ProductRunningMarqueeBoxProps {
  categoryId: string;
  categoryTitle: string;
  photos: string[];
  altTexts?: readonly string[];
  onRequestQuote?: () => void;
}

/**
 * Clean warm-champagne & gold infinite running product showcase marquee displaying
 * converted WebP product images without an internal header bar or dark backdrop.
 */
export function ProductRunningMarqueeBox({
  categoryId,
  categoryTitle,
  photos,
  altTexts,
  onRequestQuote,
}: ProductRunningMarqueeBoxProps) {
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; idx: number } | null>(null);

  const uniquePhotos = Array.from(new Set(photos.filter(Boolean)));
  if (uniquePhotos.length === 0) return null;

  const trackPhotos =
    uniquePhotos.length < 6
      ? [...uniquePhotos, ...uniquePhotos, ...uniquePhotos, ...uniquePhotos]
      : [...uniquePhotos, ...uniquePhotos];
  const durationSeconds = Math.max(32, Math.round(trackPhotos.length * 2.5));

  return (
    <div
      data-product-marquee={categoryId}
      className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/55 bg-[linear-gradient(135deg,#FFFDF7_0%,#FAF3DF_52%,#FFFDF8_100%)] px-3 py-4 text-[#182B49] shadow-[0_14px_34px_-12px_rgba(184,134,11,0.18),0_4px_14px_rgba(24,43,73,0.05)] sm:px-5 sm:py-5 dark:bg-[linear-gradient(135deg,#131D30_0%,#19273E_52%,#131D30_100%)] dark:text-white"
    >
      <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
      />

      <div className="group relative overflow-hidden py-1.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FFFDF7] to-transparent sm:w-14 dark:from-[#131D30]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FFFDF8] to-transparent sm:w-14 dark:from-[#131D30]"
        />

        <div
          style={{ animationDuration: `${durationSeconds}s` }}
          className="animate-eg-marquee-brands flex w-max items-center gap-3.5 group-hover:[animation-play-state:paused] sm:gap-4"
        >
          {trackPhotos.map((src, idx) => {
            const originIdx = idx % uniquePhotos.length;
            const altText =
              altTexts?.[originIdx] ??
              `${categoryTitle} commercial product supply ${originIdx + 1} by Eagle GFS`;
            const isDuplicate = idx >= uniquePhotos.length;

            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setZoomed({ src, alt: altText, idx: originIdx })}
                aria-hidden={isDuplicate ? true : undefined}
                tabIndex={isDuplicate ? -1 : 0}
                aria-label={`Inspect ${categoryTitle} product photo ${originIdx + 1}`}
                className={cn(
                  'group/tile relative h-32 w-44 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-white p-1.5 ring-1 ring-[#182B49]/6 shadow-[0_10px_22px_-6px_rgba(24,43,73,0.11)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8860B] hover:shadow-[0_16px_30px_-6px_rgba(184,134,11,0.28)] sm:h-36 sm:w-48 md:h-40 md:w-56',
                )}
              >
                <img
                  src={src}
                  alt={altText}
                  width={448}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover object-center transition-transform duration-500 group-hover/tile:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-white/95 text-[#8A6811] opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-200 group-hover/tile:opacity-100"
                >
                  <ZoomIn className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(zoomed)}
        onClose={() => setZoomed(null)}
        title={zoomed ? `${categoryTitle} — Product Sample ${String(zoomed.idx + 1).padStart(2, '0')}` : ''}
        description={zoomed?.alt}
      >
        {zoomed && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[#D4AF37]/45 bg-white">
              <img
                src={zoomed.src}
                alt={zoomed.alt}
                width={960}
                height={720}
                decoding="async"
                className="w-full object-cover"
              />
            </div>
            {onRequestQuote && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(null);
                    onRequestQuote();
                  }}
                  className="eg-btn-gold inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] px-4 text-xs font-extrabold text-[#182B49]"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

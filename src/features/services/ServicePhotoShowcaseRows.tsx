import { type MouseEvent, useMemo, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Wrench, ZoomIn } from 'lucide-react';
import { Modal } from '@/components/ui';
import { SERVICE_ICON_MAP } from '@/constants/serviceIcons';
import {
  SERVICE_DETAIL_BREAKDOWN_MAP,
  type ServicePhotoSlide,
} from '@/constants/serviceMedia';
import { getService3DMotion, type Service3DMotionPreset } from '@/constants/service3dMotion';
import {
  DEFAULT_SERVICE_THEME,
  SERVICE_3D_THEMES,
} from '@/constants/serviceThemes';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/utils/cn';

interface BladePalette {
  gradientClass: string;
  glowColor: string;
}

const BLADE_PALETTES: BladePalette[] = [
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#1D3566_0%,#122246_55%,#0B162C_100%)]',
    glowColor: 'rgba(212, 175, 55, 0.34)',
  },
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#145E6E_0%,#0E4250_55%,#07222B_100%)]',
    glowColor: 'rgba(14, 165, 233, 0.32)',
  },
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#7A3E18_0%,#54280F_55%,#2B1206_100%)]',
    glowColor: 'rgba(249, 115, 22, 0.32)',
  },
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#0D7051_0%,#094C36_55%,#05281C_100%)]',
    glowColor: 'rgba(16, 185, 129, 0.34)',
  },
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#5538B4_0%,#392380_55%,#180E38_100%)]',
    glowColor: 'rgba(139, 92, 246, 0.34)',
  },
  {
    gradientClass:
      'bg-[linear-gradient(155deg,#8F2323_0%,#5E1414_55%,#2C0808_100%)]',
    glowColor: 'rgba(220, 38, 38, 0.32)',
  },
];

interface IndexedSubService {
  id: string;
  title: string;
  description: string;
  photos: ServicePhotoSlide[];
  globalIndex: number;
  numberLabel: string;
  palette: BladePalette;
}

function splitIntoBalancedDecks(
  items: IndexedSubService[],
  maxPerDeck = 6,
): IndexedSubService[][] {
  if (items.length <= maxPerDeck) return [items];
  const deckCount = Math.ceil(items.length / maxPerDeck);
  const perDeck = Math.ceil(items.length / deckCount);
  const decks: IndexedSubService[][] = [];
  for (let i = 0; i < items.length; i += perDeck) {
    decks.push(items.slice(i, i + perDeck));
  }
  return decks;
}

interface AccordionDeckRowProps {
  items: IndexedSubService[];
  selectedGlobalIndex: number;
  onSelectGlobal: (globalIndex: number) => void;
  onZoomPhoto: (photo: ServicePhotoSlide, categoryTitle: string) => void;
  onRequestQuote?: () => void;
  ServiceIcon: typeof Wrench;
  accentHex: string;
  motionPreset: Service3DMotionPreset;
  prefersReduced: boolean;
  enable3D: boolean;
}

function AccordionDeckRow({
  items,
  selectedGlobalIndex,
  onSelectGlobal,
  onZoomPhoto,
  onRequestQuote,
  ServiceIcon,
  accentHex,
  motionPreset,
  prefersReduced,
  enable3D,
}: AccordionDeckRowProps) {
  const defaultIdx = items.some((i) => i.globalIndex === selectedGlobalIndex)
    ? selectedGlobalIndex
    : items[0].globalIndex;
  const [hoveredGlobalIndex, setHoveredGlobalIndex] = useState(defaultIdx);

  const activeGlobalIndex = items.some((i) => i.globalIndex === hoveredGlobalIndex)
    ? hoveredGlobalIndex
    : defaultIdx;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRotateX = useSpring(tiltX, { stiffness: 175, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 175, damping: 24 });
  const smoothSpotX = useSpring(spotX, { stiffness: 200, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 200, damping: 26 });
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(245, 224, 142, 0.16), transparent 68%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - ry) * 3.6);
    tiltY.set((rx - 0.5) * 4.2);
    spotX.set(rx * 100);
    spotY.set(ry * 100);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    spotX.set(50);
    spotY.set(50);
  };

  const activeLocalPos = Math.max(
    0,
    items.findIndex((item) => item.globalIndex === activeGlobalIndex),
  );

  return (
    <div
      style={{ perspective: 1500 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
        className="relative flex flex-col gap-3 lg:h-[410px] lg:flex-row lg:items-stretch lg:gap-2.5"
      >
        {items.map((item, localIdx) => {
          const isActive = item.globalIndex === activeGlobalIndex;
          const isSelected = item.globalIndex === selectedGlobalIndex;
          const offsetFromActive = localIdx - activeLocalPos;
          const cardRotateY =
            !prefersReduced && !isActive ? (offsetFromActive > 0 ? -6 : 6) : 0;
          const coverPhotos = item.photos.slice(0, 4);

          return (
            <div
              key={item.id}
              onMouseEnter={() => {
                setHoveredGlobalIndex(item.globalIndex);
                onSelectGlobal(item.globalIndex);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') {
                  setHoveredGlobalIndex(item.globalIndex);
                  onSelectGlobal(item.globalIndex);
                }
              }}
              style={{
                transform: prefersReduced
                  ? undefined
                  : `translateZ(${isActive ? 22 : 4}px) rotateY(${cardRotateY}deg) scale(${isActive ? 1 : 0.99})`,
                transformStyle: 'preserve-3d',
                boxShadow: isActive
                  ? `0 24px 50px rgba(8,16,32,0.44), 0 0 34px ${item.palette.glowColor}`
                  : '0 12px 24px rgba(8,16,32,0.24)',
              }}
              className={cn(
                'group relative overflow-hidden rounded-[20px] border transition-[flex-grow,transform,box-shadow,border-color,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none',
                item.palette.gradientClass,
                isActive
                  ? 'z-20 border-white/45 lg:flex-[6]'
                  : isSelected
                    ? 'z-10 border-[#F5E08E]/80 hover:brightness-110 lg:flex-[0.85]'
                    : 'z-10 border-white/25 hover:border-white/60 hover:brightness-110 lg:flex-[0.85]',
              )}
            >
              {/* Specular Cursor Shimmer */}
              {enable3D && isActive && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: spotlight }}
                  className="pointer-events-none absolute inset-0"
                />
              )}

              {/* Subtle Top Rim Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
              />

              {/* Giant Faint Watermark Icon */}
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute text-white/[0.10] transition-transform duration-700',
                  isActive
                    ? '-right-6 -bottom-8 h-56 w-56 group-hover:scale-105'
                    : 'right-1/2 bottom-5 h-36 w-36 translate-x-1/2',
                )}
              >
                <ServiceIcon className="h-full w-full" />
              </div>

              {isActive ? (
                <motion.div
                  key={`active-${item.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6"
                >
                  <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-2xl font-black tracking-tight text-white/95 sm:text-[26px]">
                          {item.numberLabel}
                        </span>
                      </div>

                      <h4 className="mt-2 font-[var(--font-heading)] text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h4>

                      <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-[14.5px]">
                        {item.description}
                      </p>
                    </div>

                    {coverPhotos.length > 1 ? (
                      <div
                        data-service-3d-anim={motionPreset.id}
                        style={{ perspective: 1100, transformStyle: 'preserve-3d' }}
                        className="grid grid-cols-2 gap-2 sm:gap-2.5 md:col-span-7"
                      >
                        {coverPhotos.map((photo, cIdx) => {
                          const pose = motionPreset.getTilePose(cIdx);
                          return (
                            <motion.button
                              key={`${item.id}-tile-${cIdx}`}
                              type="button"
                              onClick={() => onZoomPhoto(photo, item.title)}
                              aria-label={`Zoom photo: ${photo.caption}`}
                              style={{
                                transformOrigin: pose.origin ?? 'center center',
                                transformStyle: 'preserve-3d',
                              }}
                              initial={prefersReduced ? false : pose.initial}
                              animate={prefersReduced ? undefined : pose.animate}
                              whileHover={prefersReduced ? undefined : pose.hover}
                              transition={pose.transition}
                              className="group/tile relative cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-[#081326] text-left shadow-md ring-1 ring-white/20 transition-colors hover:border-[#F5E08E] focus-visible:outline-2 focus-visible:outline-[#F5E08E]"
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                width={884}
                                height={250}
                                loading="lazy"
                                decoding="async"
                                className="aspect-[12/5] w-full object-cover object-center transition-transform duration-500 group-hover/tile:scale-105"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF37]/65 bg-[#0B1628]/88 text-[#F5E08E] opacity-0 transition-opacity duration-200 group-hover/tile:opacity-100"
                              >
                                <ZoomIn className="h-3 w-3" />
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    ) : coverPhotos[0] ? (
                      <motion.button
                        type="button"
                        onClick={() => onZoomPhoto(coverPhotos[0], item.title)}
                        aria-label={`Zoom photo: ${coverPhotos[0].caption}`}
                        initial={
                          prefersReduced
                            ? false
                            : motionPreset.getTilePose(0).initial
                        }
                        animate={
                          prefersReduced
                            ? undefined
                            : motionPreset.getTilePose(0).animate
                        }
                        whileHover={
                          prefersReduced
                            ? undefined
                            : motionPreset.getTilePose(0).hover
                        }
                        transition={motionPreset.getTilePose(0).transition}
                        className="group/tile relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#D4AF37]/45 bg-[#081326] shadow-[0_14px_30px_rgba(0,0,0,0.35)] ring-1 ring-white/15 md:col-span-7"
                      >
                        <img
                          src={coverPhotos[0].src}
                          alt={coverPhotos[0].alt}
                          width={444}
                          height={278}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover/tile:scale-105"
                        />
                      </motion.button>
                    ) : null}
                  </div>

                  {onRequestQuote && (
                    <div className="mt-5 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestQuote();
                        }}
                        style={{ borderColor: `${accentHex}85` }}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border bg-[#0B1628]/80 px-4 text-xs font-bold text-[#F5E08E] transition-colors hover:bg-white/15"
                      >
                        <span>Request Work Estimate</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setHoveredGlobalIndex(item.globalIndex);
                    onSelectGlobal(item.globalIndex);
                  }}
                  aria-expanded={false}
                  aria-label={`${item.numberLabel} ${item.title}`}
                  className="relative z-10 flex h-full w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E08E] lg:flex-col lg:justify-between lg:px-3 lg:py-5"
                >
                  <div className="flex items-center gap-3 lg:flex-col">
                    <span className="text-lg font-black text-white/95 sm:text-xl">
                      {item.numberLabel}
                    </span>
                    <span className="text-white/90 lg:mt-1.5">
                      <ServiceIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <span className="font-[var(--font-heading)] text-sm font-extrabold tracking-wide text-white lg:mb-2 lg:max-h-[210px] lg:overflow-hidden lg:text-ellipsis lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-[14.5px]">
                    {item.title}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

interface ServicePhotoShowcaseRowsProps {
  serviceId: string;
  onRequestQuote?: () => void;
}

/**
 * Renders the 3D Horizontal Expanding Accordion Deck (matching AMC Services)
 * across all 12 service detail pages.
 */
export function ServicePhotoShowcaseRows({
  serviceId,
  onRequestQuote,
}: ServicePhotoShowcaseRowsProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();
  const enable3D = canHover && !prefersReduced;
  const [selectedGlobalIndex, setSelectedGlobalIndex] = useState(0);
  const [zoomed, setZoomed] = useState<{
    photo: ServicePhotoSlide;
    categoryTitle: string;
  } | null>(null);

  const rawRows = SERVICE_DETAIL_BREAKDOWN_MAP[serviceId];
  const theme = SERVICE_3D_THEMES[serviceId] ?? DEFAULT_SERVICE_THEME;
  const motionPreset = getService3DMotion(serviceId);
  const ServiceIcon = SERVICE_ICON_MAP[serviceId] ?? Wrench;

  const indexedRows: IndexedSubService[] = useMemo(() => {
    if (!rawRows) return [];
    return rawRows.map((row, idx) => ({
      ...row,
      globalIndex: idx,
      numberLabel: String(idx + 1).padStart(2, '0'),
      palette: BLADE_PALETTES[idx % BLADE_PALETTES.length],
    }));
  }, [rawRows]);

  const decks = useMemo(
    () => splitIntoBalancedDecks(indexedRows, 6),
    [indexedRows],
  );

  if (indexedRows.length === 0) return null;

  const safeSelectedIndex =
    selectedGlobalIndex < indexedRows.length ? selectedGlobalIndex : 0;

  const handleSelectGlobal = (nextGlobalIdx: number) => {
    setSelectedGlobalIndex(nextGlobalIdx);
  };

  return (
    <div className="mt-10 space-y-6 overflow-x-clip">
      {/* 3D Interactive Horizontal Accordion Decks */}
      <div className="space-y-4">
        {decks.map((deckItems, dIdx) => (
          <AccordionDeckRow
            key={`${serviceId}-deck-${dIdx}`}
            items={deckItems}
            selectedGlobalIndex={safeSelectedIndex}
            onSelectGlobal={handleSelectGlobal}
            onZoomPhoto={(photo, categoryTitle) =>
              setZoomed({ photo, categoryTitle })
            }
            onRequestQuote={onRequestQuote}
            ServiceIcon={ServiceIcon}
            accentHex={theme.accentHex}
            motionPreset={motionPreset}
            prefersReduced={prefersReduced}
            enable3D={enable3D}
          />
        ))}
      </div>

      <Modal
        isOpen={Boolean(zoomed)}
        onClose={() => setZoomed(null)}
        title={zoomed ? `${zoomed.categoryTitle} — ${zoomed.photo.caption}` : ''}
        description={zoomed?.photo.alt}
      >
        {zoomed && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[#D4AF37]/50 bg-[#0B1628]">
              <img
                src={zoomed.photo.src}
                alt={zoomed.photo.alt}
                width={888}
                height={556}
                decoding="async"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            {onRequestQuote && (
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(null);
                    onRequestQuote();
                  }}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] bg-[#182B49] px-4 text-xs font-bold text-[#F5E08E] transition-colors hover:bg-[#111E33]"
                >
                  <span>Request Quote for {zoomed.categoryTitle}</span>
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

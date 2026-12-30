import { type MouseEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Eye, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import electricianHeroImg from '@/assets/images/electrician-hero.webp';
import { SERVICE_ICON_MAP } from '@/constants/serviceIcons';
import { SERVICE_PHOTO_MAP } from '@/constants/serviceMedia';
import { type FacilityService } from '@/constants/servicesData';
import { ServiceRunningPhotoStage } from '@/features/services/ServiceRunningPhotoCard';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { getServiceRoute } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import { cn } from '@/utils/cn';

interface ServiceArchitecturalCardProps {
  service: FacilityService;
  photoSrc: string;
  index: number;
  isInspected: boolean;
  onInspect: (service: FacilityService) => void;
  prefersReduced: boolean;
  canHover: boolean;
}

function ServiceArchitecturalCard({
  service,
  photoSrc,
  index,
  isInspected,
  onInspect,
  prefersReduced,
  canHover,
}: ServiceArchitecturalCardProps) {
  const enable3D = canHover && !prefersReduced;
  const cardArticleRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 40, active: false });

  // Subtle 3D perspective cursor tilt
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 210, damping: 24 });

  const Icon = SERVICE_ICON_MAP[service.id] ?? Wrench;
  const serviceUrl = getServiceRoute(service.id);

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
      id={service.id}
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
            isInspected
              ? 'border-[#C89D3C] shadow-[0_22px_48px_-12px_rgba(31,36,43,0.18),0_0_24px_rgba(200,157,60,0.22)] ring-1 ring-[#C89D3C]/45'
              : 'border-[#D6A52D]/35 shadow-[0_12px_30px_-14px_rgba(31,36,43,0.12)] group-hover:border-[#C89D3C] group-hover:shadow-[0_24px_50px_-12px_rgba(31,36,43,0.18),0_0_20px_rgba(200,157,60,0.16)]',
          )}
        >
          {/* Full-card clickable overlay so clicking anywhere on the card opens the service */}
          <Link
            to={serviceUrl}
            aria-label={`Open ${service.title}`}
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

          {/* Clean Rectangular Image Container With Subtly Rounded Corners */}
          <div className="p-3 pb-0">
            <div className="relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[#C89D3C]/30 bg-[#1F242B]">
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                <ServiceRunningPhotoStage
                  serviceId={service.id}
                  serviceTitle={service.title}
                  primaryOverride={photoSrc}
                  fallbackAlt={`${service.title} — Eagle GFS Indian facility service specialists`}
                  intervalMs={1800}
                  staggerMs={index * 220}
                />
              </div>

              {/* Soft Architectural Bottom Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent_0%,rgba(24,28,34,0.68)_100%)]"
              />

              {/* Hover / Touch / Keyboard Focus Reveal Chip */}
              <span className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-1.5 items-center gap-1 rounded-[6px] border border-[#D6A52D]/60 bg-[#1F242B]/88 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#F3DFA2] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-95">
                <span>Explore Service</span>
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
                {service.title}
              </h3>

              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5F6672] dark:text-slate-300">
                {service.shortDesc}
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

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect(service);
                }}
                aria-expanded={isInspected}
                className="relative z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#C89D3C]/30 bg-[#F8F6F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#5F6672] transition-all duration-200 hover:border-[#8C6723] hover:text-[#1F242B] dark:bg-white/[0.06] dark:text-slate-300 dark:hover:text-white"
              >
                <Eye className="h-3.5 w-3.5 text-[#8C6723] dark:text-[#E5C56D]" aria-hidden="true" />
                <span>{isInspected ? 'Viewing' : 'Quick Scope'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

interface ServicesCatalogue3DProps {
  services: FacilityService[];
  allServices: FacilityService[];
  inspectedServiceId: string | null;
  onInspect: (service: FacilityService) => void;
}

/**
 * Premium modern architectural rectangular grid showcase in Luxury Ivory,
 * Warm Off-White, Charcoal, Champagne Gold & Muted Bronze for ServicesPage.
 */
export function ServicesCatalogue3D({
  services,
  allServices,
  inspectedServiceId,
  onInspect,
}: ServicesCatalogue3DProps) {
  const { content } = useSiteContent();
  const prefersReduced = Boolean(useReducedMotion());
  const { canHover } = useDeviceCapabilities();

  return (
    <div>
      {/* Thin Metallic Gold Architectural Top Hairline */}
      <div
        className="mb-9 h-[1px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(200,157,60,0.45)_20%,rgba(140,103,35,0.55)_50%,rgba(200,157,60,0.45)_80%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-7">
        {services.map((service) => {
          const globalIndex = allServices.findIndex((s) => s.id === service.id);
          const photoSrc =
            content.photos?.services?.[service.id] ??
            SERVICE_PHOTO_MAP[service.id] ??
            electricianHeroImg;
          return (
            <ServiceArchitecturalCard
              key={service.id}
              service={service}
              photoSrc={photoSrc}
              index={globalIndex >= 0 ? globalIndex : 0}
              isInspected={inspectedServiceId === service.id}
              onInspect={onInspect}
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
    </div>
  );
}

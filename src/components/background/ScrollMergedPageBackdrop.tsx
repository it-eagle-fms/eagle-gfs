import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getRoutePageBgSequence } from '@/constants/pageBackgroundPhotos';
import { cn } from '@/utils/cn';

/**
 * High-performance full-page sticky corporate backdrop:
 * Uses a passive rAF-throttled scroll listener with zero Framer Motion overhead,
 * decoding only the active scene on demand.
 */
export function ScrollMergedPageBackdrop() {
  const { pathname } = useLocation();
  const scenes = getRoutePageBgSequence(pathname);
  const isAdminRoute =
    pathname.startsWith('/admin') || pathname.startsWith('/enquiries');

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setHasScrolled(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || scenes.length <= 1) return undefined;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    let frameId = 0;
    const updateFromScroll = () => {
      frameId = 0;
      const sy = window.scrollY;
      if (sy > 24) setHasScrolled(true);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const clamped = Math.max(0, Math.min(0.999, sy / maxScroll));
      const nextIdx = Math.min(
        scenes.length - 1,
        Math.floor(clamped * scenes.length),
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [scenes.length]);

  const resolvedActive = activeIndex;
  const activeOpacity = isAdminRoute ? 'opacity-[0.22]' : 'opacity-[0.3]';
  const isHomeHeroCovered = pathname === '/' && !hasScrolled && resolvedActive === 0;

  return (
    <div
      aria-hidden="true"
      data-global-scroll-bg="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-x-clip select-none"
    >
      {/* Sticky full-viewport stage avoids fixed-background jank across desktop and mobile */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {scenes.map((scene, index) => {
          const isCurrent = index === resolvedActive;
          const shouldRenderImg = isCurrent && !isHomeHeroCovered;

          return (
            <div
              key={`${pathname}-${scene.id}`}
              data-global-bg-scene={scene.id}
              className={cn(
                'absolute inset-0 transition-opacity duration-700 ease-out',
                isCurrent ? activeOpacity : 'opacity-0',
              )}
            >
              {shouldRenderImg && (
                <img
                  src={scene.src}
                  alt=""
                  width={1440}
                  height={810}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                  className="h-full w-full object-cover saturate-[0.9] contrast-[1.03]"
                  style={{ objectPosition: scene.position }}
                />
              )}
            </div>
          );
        })}

        {/* Clean ivory / deep-navy veil with radial gold warmth baked directly into gradients */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage:
              'radial-gradient(circle at 84% 20%, rgba(212,175,55,0.12), transparent 52%), linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(250,248,242,0.74) 48%, rgba(255,255,255,0.84) 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage:
              'radial-gradient(circle at 84% 20%, rgba(212,175,55,0.14), transparent 52%), linear-gradient(180deg, rgba(10,18,34,0.82) 0%, rgba(17,30,51,0.76) 48%, rgba(10,18,34,0.86) 100%)',
          }}
        />
      </div>
    </div>
  );
}

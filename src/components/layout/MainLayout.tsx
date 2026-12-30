import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollMergedPageBackdrop } from '@/components/background/ScrollMergedPageBackdrop';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { PageLoader } from '@/components/common/PageLoader';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

const RouteTransitionOverlay = lazy(() =>
  import('@/components/common/RouteTransitionOverlay').then((m) => ({
    default: m.RouteTransitionOverlay,
  })),
);

const SupportWidget = lazy(() =>
  import('@/components/common/SupportWidget').then((m) => ({
    default: m.SupportWidget,
  })),
);

export function MainLayout() {
  const { pathname } = useLocation();
  const initialPathnameRef = useRef(pathname);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [mountSupportWidget, setMountSupportWidget] = useState(false);

  useEffect(() => {
    if (pathname !== initialPathnameRef.current) {
      setHasNavigated(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let idleId = 0;
    let timeoutId = 0;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(() => setMountSupportWidget(true), {
        timeout: 1200,
      });
    } else {
      timeoutId = window.setTimeout(() => setMountSupportWidget(true), 500);
    }

    return () => {
      if (idleId && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col bg-[var(--bg-page)]">
      <a href="#main-content" className="eg-skip-link">
        Skip to main content
      </a>

      {/* Zero-JS-animation top scroll progress bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2.5px] origin-left bg-[linear-gradient(90deg,#B8860B_0%,#F7E7A1_50%,#D4AF37_100%)] shadow-[0_0_10px_rgba(212,175,55,0.45)] will-change-transform"
      />

      {hasNavigated && (
        <Suspense fallback={null}>
          <RouteTransitionOverlay />
        </Suspense>
      )}
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative flex-1 overflow-x-clip focus:outline-none">
        <ScrollMergedPageBackdrop />
        <ElectricalBackdrop variant="page" />
        <div className="relative z-10">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
      {mountSupportWidget && (
        <Suspense fallback={null}>
          <SupportWidget />
        </Suspense>
      )}
    </div>
  );
}

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates matching child elements with GSAP ScrollTrigger while respecting
 * reduced-motion preferences and cleaning up contexts on unmount.
 */
export function useGsapStagger(
  containerRef: RefObject<HTMLElement | null>,
  selector = '[data-gsap-item]',
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(selector);
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [containerRef, selector]);
}

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { useSiteContent } from '@/store/siteContentContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label, summary, [data-cursor="pointer"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

/**
 * Custom branded desktop cursor showing only the original Eagle GFS circular logo
 * centered on the pointer with instant tracking and interactive hover feedback.
 * Automatically disables on touch devices (`pointer: coarse`).
 */
export function BrandLogoCursor() {
  const { content } = useSiteContent();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const visibleRef = useRef(false);
  const pointerRef = useRef(false);
  const textInputRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncAvailability = () => {
      const finePointer = mediaQuery.matches;
      setEnabled(finePointer);
      document.documentElement.classList.toggle('eg-custom-cursor', finePointer);
    };

    syncAvailability();
    mediaQuery.addEventListener('change', syncAvailability);

    return () => {
      mediaQuery.removeEventListener('change', syncAvailability);
      document.documentElement.classList.remove('eg-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (event.target !== lastTargetRef.current) {
        lastTargetRef.current = event.target;
        const target = event.target instanceof Element ? event.target : null;
        const nextPointer = Boolean(target?.closest(INTERACTIVE_SELECTOR));
        const nextTextInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
        if (pointerRef.current !== nextPointer) {
          pointerRef.current = nextPointer;
          setIsPointer(nextPointer);
        }
        if (textInputRef.current !== nextTextInput) {
          textInputRef.current = nextTextInput;
          setIsTextInput(nextTextInput);
        }
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      visibleRef.current = false;
      lastTargetRef.current = null;
      setVisible(false);
      setIsPressed(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Only the Circular Eagle GFS Logo Centered on Cursor */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          opacity: visible && !isTextInput ? 1 : 0,
        }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          animate={{
            scale: isPressed ? 0.88 : isPointer ? 1.12 : 1,
          }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-white shadow-[0_3px_10px_rgba(17,30,51,0.28)] ring-1 ring-[#182B49]/20"
        >
          <img
            src={content.photos.brandLogo}
            alt=""
            width={20}
            height={20}
            className="h-full w-full rounded-full object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

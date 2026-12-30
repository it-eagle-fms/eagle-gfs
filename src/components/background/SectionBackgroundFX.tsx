import { useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';

export type SectionBgVariant =
  | 'about'
  | 'divisions'
  | 'services'
  | 'projects'
  | 'contact';

export interface SectionBackgroundFXProps {
  variant: SectionBgVariant;
  tone?: 'light' | 'navy';
  className?: string;
}

/**
 * Static crisp constellation canvas painted only on mount/resize
 * (zero 60fps requestAnimationFrame loops or pointer listeners).
 */
function AmbientCanvasParticles({
  tone,
  density = 'normal',
}: {
  tone: 'light' | 'navy';
  density?: 'subtle' | 'normal';
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dotRgb = tone === 'navy' ? '245, 224, 142' : '24, 43, 73';
    const linkRgb = tone === 'navy' ? '147, 197, 253' : '184, 134, 11';

    const drawStaticConstellation = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      canvas.width = w;
      canvas.height = h;
      ctx.clearRect(0, 0, w, h);

      const count = w < 768 ? 10 : density === 'subtle' ? 14 : 20;
      const pts: { x: number; y: number; r: number; a: number }[] = [];
      for (let i = 0; i < count; i += 1) {
        const px = ((i * 197 + 47) % 100) / 100;
        const py = ((i * 131 + 29) % 100) / 100;
        pts.push({
          x: px * w,
          y: py * h,
          r: 1.5 + (i % 3) * 0.6,
          a: 0.16 + (i % 4) * 0.05,
        });
      }

      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j += 1) {
          const q = pts[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${linkRgb}, ${(1 - dist / 140) * 0.08})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    let rafId = window.requestAnimationFrame(drawStaticConstellation);
    const onResize = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(drawStaticConstellation);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [tone, density]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

/**
 * Tailored architectural background layers placed behind section content
 * without continuous RAF loops, scroll listeners, or GPU blur filters.
 */
export function SectionBackgroundFX({
  variant,
  tone = 'light',
  className,
}: SectionBackgroundFXProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden select-none',
        className,
      )}
    >
      {variant === 'about' && (
        <>
          <div className="absolute -top-32 right-[12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.09)_0%,rgba(59,130,246,0.05)_50%,transparent_72%)]" />
          <AmbientCanvasParticles tone={tone} density="subtle" />
        </>
      )}

      {variant === 'divisions' && (
        <div style={{ perspective: '950px' }} className="absolute inset-0">
          <div
            data-float-3d
            className={cn(
              'absolute top-[10%] right-[7%] h-32 w-32 rounded-2xl border',
              tone === 'navy'
                ? 'border-[#D4AF37]/25 bg-white/[0.03]'
                : 'border-[#182B49]/12 bg-[#3B82F6]/[0.03]',
            )}
          />
          <div
            data-float-3d
            className={cn(
              'hidden sm:block absolute bottom-[12%] left-[5%] h-36 w-36 rounded-full border-2 border-dashed',
              tone === 'navy' ? 'border-[#F5E08E]/20' : 'border-[#D4AF37]/25',
            )}
          />
          <div
            data-float-3d
            className={cn(
              'hidden lg:block absolute top-[48%] right-[22%] h-20 w-20 rotate-45 rounded-xl border',
              tone === 'navy'
                ? 'border-sky-300/18 bg-sky-400/[0.03]'
                : 'border-[#D4AF37]/25 bg-[#D4AF37]/[0.03]',
            )}
          />
        </div>
      )}

      {variant === 'services' && (
        <div
          className={cn(
            'absolute inset-0 bg-[size:52px_52px]',
            tone === 'navy'
              ? 'bg-[linear-gradient(to_right,rgba(212,175,55,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.055)_1px,transparent_1px)]'
              : 'bg-[linear-gradient(to_right,rgba(24,43,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,43,73,0.035)_1px,transparent_1px)]',
          )}
        />
      )}

      {variant === 'projects' && (
        <div
          className={cn(
            'absolute inset-0',
            tone === 'navy'
              ? 'bg-[linear-gradient(125deg,rgba(24,43,73,0.98)_0%,rgba(30,58,102,0.92)_50%,rgba(17,30,51,0.98)_100%)]'
              : 'bg-[linear-gradient(125deg,rgba(255,255,255,0)_0%,rgba(219,234,254,0.28)_48%,rgba(254,243,199,0.22)_100%)] dark:bg-[linear-gradient(125deg,rgba(13,22,39,0)_0%,rgba(30,58,102,0.25)_48%,rgba(212,175,55,0.08)_100%)]',
          )}
        />
      )}

      {variant === 'contact' && (
        <>
          <div
            className={cn(
              'absolute -top-24 left-1/4 h-[360px] w-[360px] rounded-full',
              tone === 'navy'
                ? 'bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,rgba(212,175,55,0.08)_55%,transparent_75%)]'
                : 'bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,rgba(59,130,246,0.06)_55%,transparent_75%)]',
            )}
          />
          <AmbientCanvasParticles tone={tone} density="normal" />
        </>
      )}
    </div>
  );
}

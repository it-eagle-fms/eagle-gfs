import { cn } from '@/utils/cn';

export type ElectricalBackdropVariant = 'page' | 'hero';

export interface ElectricalBackdropProps {
  variant?: ElectricalBackdropVariant;
  className?: string;
}

const CIRCUIT_NODES = [
  { cx: 180, cy: 110, r: 3.5 },
  { cx: 280, cy: 190, r: 4 },
  { cx: 520, cy: 190, r: 3.5 },
  { cx: 1120, cy: 520, r: 4 },
  { cx: 1240, cy: 440, r: 4 },
];

export function ElectricalBackdrop({
  variant = 'page',
  className,
}: ElectricalBackdropProps) {
  const isFeatured = variant === 'hero';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className,
      )}
    >
      {/* Translucent architectural backdrop so scroll-merged photography shows cleanly through */}
      {isFeatured ? (
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.62)_0%,rgba(248,250,252,0.5)_48%,rgba(255,253,247,0.64)_100%)] dark:bg-[linear-gradient(125deg,rgba(8,15,26,0.64)_0%,rgba(13,22,39,0.54)_48%,rgba(17,30,51,0.66)_100%)]" />
      ) : (
        <div className="absolute inset-0 bg-transparent" />
      )}

      {/* Subtle Architectural Radial Contrast without costly GPU blur filters */}
      <div
        className={cn(
          'absolute -top-24 -right-20 h-[380px] w-[380px] rounded-full',
          isFeatured
            ? 'bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(245,224,142,0.06)_55%,transparent_100%)]'
            : 'bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)]',
        )}
      />
      <div
        className={cn(
          'absolute -bottom-28 -left-24 h-[360px] w-[360px] rounded-full',
          isFeatured
            ? 'bg-[radial-gradient(circle,rgba(245,224,142,0.14)_0%,rgba(24,43,73,0.04)_55%,transparent_100%)]'
            : 'bg-[radial-gradient(circle,rgba(24,43,73,0.04)_0%,transparent_70%)]',
        )}
      />

      {/* Crisp Architectural Gold / Navy Line Grid */}
      <div
        className={cn(
          'absolute inset-0 bg-[size:48px_48px]',
          isFeatured
            ? 'bg-[linear-gradient(to_right,rgba(24,43,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,43,73,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(212,175,55,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.06)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(to_right,rgba(24,43,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,43,73,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(212,175,55,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.05)_1px,transparent_1px)]',
        )}
      />

      {/* Clean Architectural Gold Network Geometric Arcs & Nodes */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={cn(
          'absolute inset-0 h-full w-full',
          isFeatured
            ? 'text-[#182B49]/10 dark:text-[#D4AF37]/16'
            : 'text-[#182B49]/10 dark:text-[#D4AF37]/14',
        )}
      >
        <g transform="translate(1320 640)">
          {[140, 185, 230, 275, 320, 365].map((radius, idx) => (
            <circle
              key={radius}
              cx="0"
              cy="0"
              r={radius}
              stroke={idx % 2 === 0 ? '#D4AF37' : '#F5E08E'}
              strokeOpacity={isFeatured ? 0.25 - idx * 0.025 : 0.14}
              strokeWidth="1.5"
              strokeDasharray={idx % 2 === 1 ? '18 14' : undefined}
            />
          ))}
          <circle
            cx="-185"
            cy="0"
            r="5"
            fill="#F5E08E"
            fillOpacity={isFeatured ? 0.82 : 0.4}
          />
          <circle
            cx="-230"
            cy="-95"
            r="5"
            fill="#D4AF37"
            fillOpacity={isFeatured ? 0.74 : 0.34}
          />
          <circle
            cx="-140"
            cy="-165"
            r="5"
            fill="#F5E08E"
            fillOpacity={isFeatured ? 0.82 : 0.4}
          />
        </g>

        <path
          d="M-40 110 H180 L280 190 H520 L600 110 H820"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M-40 520 H240 L310 450 H640"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        {CIRCUIT_NODES.map((node, index) => (
          <g key={`${node.cx}-${node.cy}-${index}`}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 4}
              stroke="#D4AF37"
              strokeOpacity="0.28"
              strokeWidth="1"
              fill="none"
            />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="currentColor" />
          </g>
        ))}
      </svg>
    </div>
  );

}

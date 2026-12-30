import type { ReactNode } from 'react';

export const BRAND_SVGS_PLUMBING_TOOLS: Record<string, () => ReactNode> = {
  supreme: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="Supreme">
      <path d="M14,22 L28,12 L28,32 Z" fill="#D61F26" />
      <text
        x="90"
        y="28"
        textAnchor="middle"
        fill="#D61F26"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="22"
      >
        Supreme
      </text>
    </svg>
  ),
  'finolex-pipes': () => (
    <svg viewBox="0 0 170 46" className="h-9 w-full max-w-[136px]" role="img" aria-label="Finolex Pipes">
      <circle cx="20" cy="22" r="9" fill="none" stroke="#0369A1" strokeWidth="3.5" />
      <text
        x="36"
        y="27"
        fill="#0369A1"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="18"
        letterSpacing="-0.3"
      >
        Finolex Pipes
      </text>
    </svg>
  ),
  jaquar: () => (
    <svg viewBox="0 0 155 48" className="h-10 w-full max-w-[126px]" role="img" aria-label="Jaquar">
      <rect x="8" y="6" width="139" height="36" rx="8" fill="#125B50" />
      <path d="M24,20 Q36,12 46,19" fill="none" stroke="#F5E08E" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="85"
        y="30"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="0.5"
      >
        Jaquar
      </text>
    </svg>
  ),
  kohler: () => (
    <svg viewBox="0 0 165 42" className="h-8 w-full max-w-[132px]" role="img" aria-label="KOHLER">
      <text
        x="82.5"
        y="28"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Georgia, Times New Roman, serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="2.4"
      >
        KOHLER
      </text>
    </svg>
  ),
  parryware: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="Parryware">
      <path d="M18,14 C13,22 18,31 24,31 C30,31 35,22 24,11 Z" fill="#D61F26" opacity="0.88" />
      <text
        x="94"
        y="27"
        textAnchor="middle"
        fill="#1F2937"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="800"
        fontSize="20"
      >
        Parryware
      </text>
    </svg>
  ),
  kranti: () => (
    <svg viewBox="0 0 160 48" className="h-10 w-full max-w-[128px]" role="img" aria-label="KRANTI Water Meter">
      <circle cx="24" cy="22" r="10" fill="none" stroke="#1E3A8A" strokeWidth="2.5" />
      <path d="M24,22 L29,17" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="42"
        y="25"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="20"
        letterSpacing="0.8"
      >
        KRANTI
      </text>
      <text
        x="92"
        y="37"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        WATER METER
      </text>
    </svg>
  ),
  jsl: () => (
    <svg viewBox="0 0 155 46" className="h-9 w-full max-w-[124px]" role="img" aria-label="JSL Plumbing Services">
      <text
        x="77.5"
        y="26"
        textAnchor="middle"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="2"
      >
        JSL
      </text>
      <text
        x="77.5"
        y="38"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="0.6"
      >
        PLUMBING SERVICES
      </text>
    </svg>
  ),
  ashirvad: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="ashirvad">
      <g transform="translate(14, 12)">
        <circle cx="9" cy="9" r="9" fill="#DC2626" />
        <path d="M5,11 Q9,4 13,11" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
      </g>
      <text
        x="38"
        y="27"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="21"
        letterSpacing="-0.3"
      >
        ashirvad
      </text>
    </svg>
  ),
  prince: () => (
    <svg viewBox="0 0 160 44" className="h-9 w-full max-w-[128px]" role="img" aria-label="PRINCE">
      <polygon points="18,22 23,12 29,18 35,12 40,22" fill="#B91C1C" />
      <text
        x="96"
        y="28"
        textAnchor="middle"
        fill="#B91C1C"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1"
      >
        PRINCE
      </text>
    </svg>
  ),
  hindware: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="hindware">
      <path d="M16,13 L16,31 M16,22 Q24,18 24,31" fill="none" stroke="#D61F26" strokeWidth="3.2" strokeLinecap="round" />
      <text
        x="32"
        y="28"
        fill="#D61F26"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.5"
      >
        hindware
      </text>
    </svg>
  ),
  cera: () => (
    <svg viewBox="0 0 155 46" className="h-9 w-full max-w-[124px]" role="img" aria-label="CERA">
      <rect x="22" y="7" width="111" height="32" rx="16" fill="#0056A6" />
      <text
        x="77.5"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="2.2"
      >
        CERA
      </text>
    </svg>
  ),
  toto: () => (
    <svg viewBox="0 0 145 42" className="h-8 w-full max-w-[116px]" role="img" aria-label="TOTO">
      <text
        x="72.5"
        y="29"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Georgia, Times New Roman, serif"
        fontWeight="900"
        fontSize="25"
        letterSpacing="2.6"
      >
        TOTO
      </text>
    </svg>
  ),
  astral: () => (
    <svg viewBox="0 0 165 48" className="h-10 w-full max-w-[132px]" role="img" aria-label="ASTRAL Pipes">
      <polygon points="24,10 34,27 14,27" fill="none" stroke="#1E3A8A" strokeWidth="2.8" />
      <text
        x="42"
        y="26"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="0.8"
      >
        ASTRAL
      </text>
      <text
        x="96"
        y="38"
        textAnchor="middle"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        PIPES
      </text>
    </svg>
  ),
  geberit: () => (
    <svg viewBox="0 0 165 42" className="h-8 w-full max-w-[132px]" role="img" aria-label="GEBERIT">
      <text
        x="82.5"
        y="27"
        textAnchor="middle"
        fill="#0F4C81"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1.8"
      >
        GEBERIT
      </text>
    </svg>
  ),
  dorma: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="DORMA">
      <rect x="20" y="9" width="120" height="26" rx="4" fill="#B91C1C" />
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="2.2"
      >
        DORMA
      </text>
    </svg>
  ),
  ebco: () => (
    <svg viewBox="0 0 150 44" className="h-8 w-full max-w-[120px]" role="img" aria-label="ebco">
      <circle cx="28" cy="22" r="10" fill="#1E3A8A" />
      <text
        x="28"
        y="26"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="12"
      >
        e
      </text>
      <text
        x="45"
        y="29"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="25"
      >
        ebco
      </text>
    </svg>
  ),
  stanley: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="STANLEY">
      <polygon points="16,9 152,9 144,37 8,37" fill="#FACC15" stroke="#111827" strokeWidth="1.5" />
      <text
        x="81"
        y="29"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="20"
        letterSpacing="1.2"
      >
        STANLEY
      </text>
    </svg>
  ),
  freeman: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="FREEMAN">
      <rect x="14" y="9" width="137" height="28" rx="4" fill="#111827" />
      <rect x="14" y="9" width="14" height="28" rx="2" fill="#DC2626" />
      <text
        x="90"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="1.2"
      >
        FREEMAN
      </text>
    </svg>
  ),
  fluke: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="FLUKE">
      <rect x="18" y="8" width="124" height="30" rx="4" fill="#F59E0B" />
      <text
        x="80"
        y="29"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.8"
      >
        FLUKE
      </text>
    </svg>
  ),
  mextech: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="MEXTECH">
      <rect x="14" y="30" width="137" height="3" rx="1.5" fill="#1D4ED8" />
      <text
        x="82.5"
        y="25"
        textAnchor="middle"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1"
      >
        MEXTECH
      </text>
    </svg>
  ),
  electrex: () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[136px]" role="img" aria-label="ELECTREX Power Tools">
      <polygon points="18,12 26,12 21,21 27,21 15,34 19,23 13,23" fill="#15803D" />
      <text
        x="35"
        y="25"
        fill="#15803D"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="0.8"
      >
        ELECTREX
      </text>
      <text
        x="95"
        y="37"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="1.2"
      >
        POWER TOOLS
      </text>
    </svg>
  ),
  hitachi: () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[136px]" role="img" aria-label="HITACHI Power Tools">
      <rect x="16" y="7" width="138" height="25" rx="4" fill="#65A30D" />
      <text
        x="85"
        y="24.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.5"
      >
        HITACHI
      </text>
      <text
        x="85"
        y="42"
        textAnchor="middle"
        fill="#365314"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1"
      >
        POWER TOOLS
      </text>
    </svg>
  ),
  godrej: () => (
    <svg viewBox="0 0 155 44" className="h-9 w-full max-w-[126px]" role="img" aria-label="Godrej">
      <path d="M22,34 Q78,39 133,34" fill="none" stroke="#9D174D" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="77.5"
        y="28"
        textAnchor="middle"
        fill="#9D174D"
        fontFamily="Georgia, Times New Roman, serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="26"
      >
        Godrej
      </text>
    </svg>
  ),
  'jk-super-drive': () => (
    <svg viewBox="0 0 175 46" className="h-9 w-full max-w-[140px]" role="img" aria-label="JK Super Drive">
      <circle cx="20" cy="23" r="10.5" fill="#111827" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fill="#FACC15"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="10"
      >
        JK
      </text>
      <text
        x="37"
        y="27"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="-0.2"
      >
        JK Super Drive
      </text>
    </svg>
  ),
  taparia: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="TAPARIA">
      <rect x="14" y="10" width="137" height="24" rx="12" fill="#0284C7" />
      <text
        x="82.5"
        y="27.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.6"
      >
        TAPARIA
      </text>
    </svg>
  ),
  '3m': () => (
    <svg viewBox="0 0 120 48" className="h-10 w-full max-w-[100px]" role="img" aria-label="3M">
      <text
        x="60"
        y="36"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="36"
        letterSpacing="-2"
      >
        3M
      </text>
    </svg>
  ),
  jainson: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="Jainson">
      <circle cx="22" cy="22" r="9" fill="#DC2626" />
      <path d="M18,22 L26,22" stroke="#FFFFFF" strokeWidth="2.4" />
      <text
        x="38"
        y="28"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
      >
        Jainson
      </text>
    </svg>
  ),
  pidilite: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Pidilite">
      <circle cx="22" cy="22" r="11" fill="#1D4ED8" />
      <circle cx="22" cy="22" r="5" fill="#F59E0B" />
      <text
        x="40"
        y="28"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
      >
        Pidilite
      </text>
    </svg>
  ),
  meco: () => (
    <svg viewBox="0 0 155 44" className="h-8 w-full max-w-[124px]" role="img" aria-label="MECO">
      <polygon points="18,30 24,14 30,30" fill="#991B1B" />
      <text
        x="86"
        y="28"
        textAnchor="middle"
        fill="#991B1B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="1.6"
      >
        MECO
      </text>
    </svg>
  ),
  honeywell: () => (
    <svg viewBox="0 0 165 42" className="h-8 w-full max-w-[132px]" role="img" aria-label="Honeywell">
      <text
        x="82.5"
        y="28"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="-0.4"
      >
        Honeywell
      </text>
    </svg>
  ),
  skil: () => (
    <svg viewBox="0 0 150 44" className="h-8 w-full max-w-[120px]" role="img" aria-label="SKIL">
      <rect x="25" y="9" width="100" height="26" rx="4" fill="#DC2626" />
      <text
        x="75"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.6"
      >
        SKIL
      </text>
    </svg>
  ),
  bosch: () => (
    <svg viewBox="0 0 175 46" className="h-9 w-full max-w-[140px]" role="img" aria-label="BOSCH">
      <g transform="translate(10, 9)">
        <circle cx="14" cy="14" r="12" fill="none" stroke="#475569" strokeWidth="2.5" />
        <rect x="9" y="6" width="10" height="16" rx="2" fill="none" stroke="#475569" strokeWidth="2" />
        <line x1="9" y1="11" x2="19" y2="11" stroke="#475569" strokeWidth="1.5" />
        <line x1="9" y1="17" x2="19" y2="17" stroke="#475569" strokeWidth="1.5" />
      </g>
      <text
        x="43"
        y="29"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="1.2"
      >
        BOSCH
      </text>
    </svg>
  ),
  hafele: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="HÄFELE">
      <rect x="18" y="31" width="129" height="3" fill="#B91C1C" />
      <text
        x="82.5"
        y="26"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.8"
      >
        HÄFELE
      </text>
    </svg>
  ),
};

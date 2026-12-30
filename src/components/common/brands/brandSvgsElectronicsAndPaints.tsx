import type { ReactNode } from 'react';

export const BRAND_SVGS_ELECTRONICS_PAINTS: Record<string, () => ReactNode> = {
  canon: () => (
    <svg viewBox="0 0 150 42" className="h-8 w-full max-w-[122px]" role="img" aria-label="Canon">
      <text
        x="75"
        y="29"
        textAnchor="middle"
        fill="#CC0000"
        fontFamily="Georgia, Times New Roman, serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="-0.8"
      >
        Canon
      </text>
    </svg>
  ),
  brother: () => (
    <svg viewBox="0 0 160 42" className="h-8 w-full max-w-[128px]" role="img" aria-label="brother">
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fill="#0D2E8B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="-0.5"
      >
        brother
      </text>
      <rect x="25" y="32" width="110" height="2" rx="1" fill="#0D2E8B" opacity="0.25" />
    </svg>
  ),
  xerox: () => (
    <svg viewBox="0 0 165 44" className="h-9 w-full max-w-[132px]" role="img" aria-label="xerox">
      <circle cx="24" cy="22" r="13.5" fill="#D92228" />
      <path d="M15,13 C22,20 26,24 33,31 M33,13 C25,21 22,24 15,31" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <text
        x="45"
        y="28"
        fill="#D92228"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="23"
        letterSpacing="0.2"
      >
        xerox
      </text>
    </svg>
  ),
  lexmark: () => (
    <svg viewBox="0 0 170 44" className="h-9 w-full max-w-[136px]" role="img" aria-label="LEXMARK">
      <g transform="translate(14, 10)">
        <polygon points="10,0 20,12 10,24 0,12" fill="none" stroke="#16A34A" strokeWidth="3.2" />
        <polygon points="10,6 15,12 10,18 5,12" fill="#16A34A" />
      </g>
      <text
        x="42"
        y="28"
        fill="#0F172A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="0.6"
      >
        LEXMARK
      </text>
    </svg>
  ),
  oki: () => (
    <svg viewBox="0 0 140 46" className="h-9 w-full max-w-[116px]" role="img" aria-label="OKI Printing Solutions">
      <text
        x="70"
        y="25"
        textAnchor="middle"
        fill="#D81E27"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="25"
        letterSpacing="2"
      >
        OKI
      </text>
      <text
        x="70"
        y="38"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="0.6"
      >
        Printing Solutions
      </text>
    </svg>
  ),
  samsung: () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[138px]" role="img" aria-label="SAMSUNG">
      <ellipse cx="85" cy="24" rx="72" ry="18" transform="rotate(-5 85 24)" fill="#1428A0" />
      <text
        x="85"
        y="29.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="1.8"
      >
        SAMSUNG
      </text>
    </svg>
  ),
  ricoh: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="RICOH">
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fill="#CF142B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="25"
        letterSpacing="1.2"
      >
        RICOH
      </text>
    </svg>
  ),
  panasonic: () => (
    <svg viewBox="0 0 170 42" className="h-8 w-full max-w-[138px]" role="img" aria-label="Panasonic">
      <text
        x="85"
        y="27"
        textAnchor="middle"
        fill="#0041C2"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="-0.4"
      >
        Panasonic
      </text>
    </svg>
  ),
  sharp: () => (
    <svg viewBox="0 0 160 42" className="h-8 w-full max-w-[128px]" role="img" aria-label="SHARP">
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fill="#E60012"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="1.6"
      >
        SHARP
      </text>
    </svg>
  ),
  epson: () => (
    <svg viewBox="0 0 160 42" className="h-8 w-full max-w-[128px]" role="img" aria-label="EPSON">
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fill="#003399"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="1.2"
      >
        EPSON
      </text>
    </svg>
  ),
  toshiba: () => (
    <svg viewBox="0 0 170 42" className="h-8 w-full max-w-[136px]" role="img" aria-label="TOSHIBA">
      <text
        x="85"
        y="28"
        textAnchor="middle"
        fill="#E61E1E"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="1.5"
      >
        TOSHIBA
      </text>
    </svg>
  ),
  sagem: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="SAGEM">
      <path d="M18,22 L28,12 L28,32 Z" fill="#0F4C81" />
      <text
        x="90"
        y="28"
        textAnchor="middle"
        fill="#0F4C81"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.2"
      >
        SAGEM
      </text>
    </svg>
  ),
  lanier: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="LANIER">
      <rect x="20" y="32" width="120" height="3" rx="1.5" fill="#D92328" />
      <text
        x="80"
        y="26"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.8"
      >
        LANIER
      </text>
    </svg>
  ),
  'konica-minolta': () => (
    <svg viewBox="0 0 180 48" className="h-10 w-full max-w-[144px]" role="img" aria-label="KONICA MINOLTA">
      <g transform="translate(10, 11)">
        <circle cx="13" cy="13" r="12" fill="#0066B3" />
        <line x1="3" y1="8" x2="23" y2="8" stroke="#FFFFFF" strokeWidth="1.6" />
        <line x1="2" y1="13" x2="24" y2="13" stroke="#FFFFFF" strokeWidth="1.6" />
        <line x1="3" y1="18" x2="23" y2="18" stroke="#FFFFFF" strokeWidth="1.6" />
      </g>
      <text
        x="42"
        y="22"
        fill="#0066B3"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="13.5"
        letterSpacing="0.8"
      >
        KONICA MINOLTA
      </text>
      <rect x="42" y="27" width="126" height="2.2" fill="#0066B3" opacity="0.35" />
    </svg>
  ),
  'nippon-paint': () => (
    <svg viewBox="0 0 176 46" className="h-9 w-full max-w-[140px]" role="img" aria-label="NIPPON PAINT">
      <g transform="translate(10, 9)">
        <circle cx="13" cy="13" r="12.5" fill="#D91E2A" />
        <path d="M8,19 L8,7 L18,19 L18,7" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text
        x="42"
        y="23"
        fill="#D91E2A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="15.5"
        letterSpacing="0.5"
      >
        NIPPON
      </text>
      <text
        x="42"
        y="36"
        fill="#0B3B8C"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="12"
        letterSpacing="1.6"
      >
        PAINT
      </text>
    </svg>
  ),
  'asian-paints': () => (
    <svg viewBox="0 0 176 48" className="h-10 w-full max-w-[140px]" role="img" aria-label="asianpaints">
      <g transform="translate(12, 8)">
        <path d="M2,18 C6,5 17,4 21,14 C23,19 19,24 14,21 C10,19 14,9 24,10" fill="none" stroke="#C8102E" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="24" cy="10" r="3" fill="#F59E0B" />
      </g>
      <text
        x="44"
        y="29"
        fill="#C8102E"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="-0.5"
      >
        asianpaints
      </text>
    </svg>
  ),
  berger: () => (
    <svg viewBox="0 0 170 50" className="h-10 w-full max-w-[136px]" role="img" aria-label="Berger Paint Your Imagination">
      <path d="M36,12 Q85,2 134,12" fill="none" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
      <path d="M44,14 Q85,6 126,14" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
      <text
        x="85"
        y="32"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
      >
        Berger
      </text>
      <text
        x="85"
        y="44"
        textAnchor="middle"
        fill="#64748B"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="8.5"
      >
        Paint Your Imagination
      </text>
    </svg>
  ),
  kajaria: () => (
    <svg viewBox="0 0 164 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Kajaria">
      <rect x="14" y="11" width="18" height="22" rx="2" fill="#1D3557" />
      <path d="M19,15 L19,29 M19,22 L27,15 M22,20 L28,29" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text
        x="42"
        y="29"
        fill="#1D3557"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="-0.4"
      >
        Kajaria
      </text>
    </svg>
  ),
  somany: () => (
    <svg viewBox="0 0 165 44" className="h-9 w-full max-w-[132px]" role="img" aria-label="SOMANY">
      <rect x="12" y="12" width="10" height="10" fill="#DC2626" />
      <rect x="18" y="18" width="10" height="10" fill="#1E293B" />
      <text
        x="36"
        y="28"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1"
      >
        SOMANY
      </text>
    </svg>
  ),
  ramco: () => (
    <svg viewBox="0 0 165 48" className="h-10 w-full max-w-[132px]" role="img" aria-label="RAMCO Supergrade Cement">
      <polygon points="82.5,5 142,16 23,16" fill="#1E3A8A" opacity="0.16" />
      <text
        x="82.5"
        y="28"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="1.2"
      >
        RAMCO
      </text>
      <text
        x="82.5"
        y="40"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="0.8"
      >
        SUPERGRADE CEMENT
      </text>
    </svg>
  ),
  birla: () => (
    <svg viewBox="0 0 160 48" className="h-10 w-full max-w-[128px]" role="img" aria-label="Birla White">
      <circle cx="80" cy="14" r="7" fill="#0369A1" opacity="0.18" />
      <path d="M72,15 A8,8 0 0,1 88,15" fill="none" stroke="#0369A1" strokeWidth="2.5" />
      <text
        x="80"
        y="30"
        textAnchor="middle"
        fill="#0369A1"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
      >
        Birla
      </text>
      <text
        x="80"
        y="41"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="0.8"
      >
        WHITE &amp; CEMENT
      </text>
    </svg>
  ),
  'jk-wall-putty': () => (
    <svg viewBox="0 0 175 46" className="h-9 w-full max-w-[140px]" role="img" aria-label="JK WALL PUTTY">
      <rect x="8" y="10" width="32" height="24" rx="4" fill="#DC2626" />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="15"
      >
        JK
      </text>
      <text
        x="48"
        y="27"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="15"
        letterSpacing="0.4"
      >
        WALL PUTTY
      </text>
    </svg>
  ),
  johnson: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="JOHNSON">
      <rect x="16" y="10" width="133" height="24" rx="3" fill="#DC2626" />
      <text
        x="82.5"
        y="27.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="1.6"
      >
        JOHNSON
      </text>
    </svg>
  ),
  'dr-fixit': () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[136px]" role="img" aria-label="Dr. Fixit">
      <g transform="translate(12, 9)">
        <path d="M3,19 C3,9 23,9 23,19 Z" fill="#FACC15" stroke="#1E3A8A" strokeWidth="1.8" />
        <rect x="1" y="18" width="24" height="3.5" rx="1.5" fill="#1E3A8A" />
      </g>
      <text
        x="44"
        y="29"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="-0.3"
      >
        Dr. Fixit
      </text>
    </svg>
  ),
};

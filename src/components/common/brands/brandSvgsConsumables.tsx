import type { ReactNode } from 'react';

export const BRAND_SVGS_CONSUMABLES: Record<string, () => ReactNode> = {
  tupperware: () => (
    <svg viewBox="0 0 165 44" className="h-8 w-full max-w-[132px]" role="img" aria-label="Tupperware">
      <path d="M22,12 Q82.5,6 143,12" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
      <text
        x="82.5"
        y="29"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="20"
        letterSpacing="-0.3"
      >
        Tupperware
      </text>
    </svg>
  ),
  noritake: () => (
    <svg viewBox="0 0 160 44" className="h-8 w-full max-w-[128px]" role="img" aria-label="Noritake">
      <circle cx="24" cy="22" r="9" fill="none" stroke="#1E3A8A" strokeWidth="2" />
      <text
        x="24"
        y="25.5"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Georgia, serif"
        fontWeight="900"
        fontSize="11"
      >
        N
      </text>
      <text
        x="94"
        y="28"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Georgia, Times New Roman, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="22"
      >
        Noritake
      </text>
    </svg>
  ),
  'clay-craft': () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[136px]" role="img" aria-label="CLAY CRAFT Fine Tableware">
      <path d="M18,22 A11,11 0 1,1 32,12" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
      <text
        x="96"
        y="24"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="1"
      >
        CLAY CRAFT
      </text>
      <text
        x="96"
        y="37"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="9"
      >
        Fine Tableware
      </text>
    </svg>
  ),
  united: () => (
    <svg viewBox="0 0 155 44" className="h-8 w-full max-w-[124px]" role="img" aria-label="UNITED">
      <rect x="20" y="9" width="115" height="26" rx="4" fill="#991B1B" />
      <text
        x="77.5"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="1.8"
      >
        UNITED
      </text>
    </svg>
  ),
  milton: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="MILTON">
      <rect x="16" y="8" width="128" height="30" rx="6" fill="#D61F26" />
      <text
        x="80"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="20"
        letterSpacing="1.5"
      >
        MILTON
      </text>
    </svg>
  ),
  'totally-bamboo': () => (
    <svg viewBox="0 0 175 48" className="h-10 w-full max-w-[140px]" role="img" aria-label="TOTALLY BAMBOO">
      <rect x="6" y="7" width="163" height="34" rx="8" fill="#FEF9C3" stroke="#65A30D" strokeWidth="1.2" />
      <path d="M18,29 L18,16 M22,29 L22,19" stroke="#365314" strokeWidth="2.5" strokeLinecap="round" />
      <text
        x="96"
        y="28"
        textAnchor="middle"
        fill="#365314"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="13.5"
        letterSpacing="0.5"
      >
        TOTALLY BAMBOO
      </text>
    </svg>
  ),
  borosil: () => (
    <svg viewBox="0 0 165 44" className="h-9 w-full max-w-[132px]" role="img" aria-label="BOROSIL">
      <path d="M22,10 C17,18 22,28 28,28 C34,28 38,19 28,9 Z" fill="#1E3A8A" />
      <circle cx="28" cy="20" r="3" fill="#FFFFFF" />
      <text
        x="96"
        y="28"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1.5"
      >
        BOROSIL
      </text>
    </svg>
  ),
  'up-tableware': () => (
    <svg viewBox="0 0 140 48" className="h-10 w-full max-w-[116px]" role="img" aria-label="UP Since 1948">
      <circle cx="70" cy="18" r="14" fill="#B91C1C" />
      <text
        x="70"
        y="24"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontWeight="900"
        fontSize="16"
      >
        UP
      </text>
      <text
        x="70"
        y="42"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1"
      >
        SINCE 1948
      </text>
    </svg>
  ),
  fns: () => (
    <svg viewBox="0 0 130 46" className="h-9 w-full max-w-[108px]" role="img" aria-label="fns">
      <rect x="25" y="7" width="80" height="32" rx="16" fill="#DC2626" />
      <text
        x="65"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="22"
      >
        fns
      </text>
    </svg>
  ),
  montavo: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="montavo">
      <rect x="14" y="8" width="132" height="30" rx="6" fill="#B91C1C" />
      <text
        x="80"
        y="28.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="20"
        letterSpacing="0.5"
      >
        montavo
      </text>
    </svg>
  ),
  diversey: () => (
    <svg viewBox="0 0 165 44" className="h-9 w-full max-w-[132px]" role="img" aria-label="Diversey">
      <circle cx="20" cy="22" r="9" fill="#0284C7" opacity="0.2" />
      <path d="M16,22 C19,14 25,14 24,23 C23,28 17,28 16,22 Z" fill="#0284C7" />
      <text
        x="36"
        y="28"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
      >
        Diversey
      </text>
    </svg>
  ),
  aristo: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="ARISTO">
      <rect x="18" y="8" width="124" height="30" rx="6" fill="#DC2626" />
      <text
        x="80"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1.4"
      >
        ARISTO
      </text>
    </svg>
  ),
  'kimberly-clark': () => (
    <svg viewBox="0 0 175 48" className="h-10 w-full max-w-[140px]" role="img" aria-label="Kimberly-Clark PROFESSIONAL">
      <rect x="8" y="6" width="159" height="24" rx="5" fill="#0284C7" />
      <text
        x="87.5"
        y="22.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="14.5"
      >
        Kimberly-Clark
      </text>
      <text
        x="87.5"
        y="41"
        textAnchor="middle"
        fill="#0369A1"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        PROFESSIONAL
      </text>
    </svg>
  ),
  gala: () => (
    <svg viewBox="0 0 155 48" className="h-10 w-full max-w-[124px]" role="img" aria-label="Gala FREUDENBERG">
      <text
        x="77.5"
        y="25"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
      >
        Gala
      </text>
      <text
        x="77.5"
        y="38"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="1.4"
      >
        FREUDENBERG
      </text>
    </svg>
  ),
  unilever: () => (
    <svg viewBox="0 0 170 46" className="h-9 w-full max-w-[136px]" role="img" aria-label="Unilever">
      <g transform="translate(14, 7)">
        <path
          d="M4,4 L4,19 C4,25 18,25 18,19 L18,4"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle cx="4" cy="4" r="2" fill="#0284C7" />
        <circle cx="18" cy="4" r="2" fill="#0284C7" />
        <circle cx="11" cy="23" r="1.8" fill="#1D4ED8" />
      </g>
      <text
        x="44"
        y="29"
        fill="#1D4ED8"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="23"
      >
        Unilever
      </text>
    </svg>
  ),
  dabur: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="Dabur">
      <g transform="translate(14, 9)">
        <circle cx="12" cy="11" r="10" fill="#15803D" />
        <path d="M12,18 L12,7 M7,11 Q12,6 17,11" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      <text
        x="42"
        y="29"
        fill="#DC2626"
        fontFamily="Georgia, serif"
        fontWeight="900"
        fontSize="23"
      >
        Dabur
      </text>
    </svg>
  ),
  swiffer: () => (
    <svg viewBox="0 0 160 46" className="h-9 w-full max-w-[128px]" role="img" aria-label="Swiffer">
      <rect x="16" y="7" width="128" height="32" rx="16" fill="#84CC16" />
      <text
        x="80"
        y="29"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="21"
      >
        Swiffer
      </text>
    </svg>
  ),
  nilkamal: () => (
    <svg viewBox="0 0 165 44" className="h-9 w-full max-w-[132px]" role="img" aria-label="Nilkamal">
      <g transform="translate(12, 12)">
        <path d="M2,18 Q10,4 18,18 Q10,13 2,18 Z" fill="#0284C7" />
        <circle cx="10" cy="6" r="2.5" fill="#F59E0B" />
      </g>
      <text
        x="36"
        y="28"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="21"
      >
        Nilkamal
      </text>
    </svg>
  ),
  roots: () => (
    <svg viewBox="0 0 160 48" className="h-10 w-full max-w-[128px]" role="img" aria-label="ROOTS Adding Value">
      <text
        x="80"
        y="26"
        textAnchor="middle"
        fill="#B45309"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="1.6"
      >
        ROOTS
      </text>
      <text
        x="80"
        y="38"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="1.2"
      >
        ADDING VALUE
      </text>
    </svg>
  ),
  karcher: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="KÄRCHER">
      <rect x="14" y="7" width="137" height="32" rx="4" fill="#FACC15" />
      <text
        x="82.5"
        y="27"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="1.2"
      >
        KÄRCHER
      </text>
      <rect x="28" y="32" width="109" height="2.2" fill="#111827" />
    </svg>
  ),
  'jk-copier': () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="JK COPIER">
      <rect x="12" y="8" width="141" height="30" rx="5" fill="#B91C1C" />
      <text
        x="82.5"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.2"
      >
        JK COPIER
      </text>
    </svg>
  ),
  nataraj: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="NATARAJ">
      <rect x="14" y="8" width="137" height="30" rx="4" fill="#DC2626" />
      <rect x="14" y="31" width="137" height="7" rx="2" fill="#111827" />
      <text
        x="82.5"
        y="26"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.6"
      >
        NATARAJ
      </text>
    </svg>
  ),
  reynolds: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Reynolds">
      <rect x="14" y="8" width="137" height="30" rx="15" fill="#DC2626" />
      <text
        x="82.5"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="21"
      >
        Reynolds
      </text>
    </svg>
  ),
  camlin: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Camlin">
      <rect x="16" y="7" width="133" height="32" rx="6" fill="#DC2626" />
      <circle cx="33" cy="23" r="6" fill="#FACC15" />
      <text
        x="94"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
      >
        Camlin
      </text>
    </svg>
  ),
  flair: () => (
    <svg viewBox="0 0 150 46" className="h-9 w-full max-w-[120px]" role="img" aria-label="Flair">
      <rect x="22" y="8" width="106" height="30" rx="6" fill="#DC2626" />
      <text
        x="75"
        y="29.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="23"
      >
        Flair
      </text>
    </svg>
  ),
  parker: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="PARKER">
      <g transform="translate(14, 10)">
        <ellipse cx="10" cy="13" rx="8" ry="11" fill="none" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="10" y1="1" x2="10" y2="25" stroke="#D4AF37" strokeWidth="2.2" />
        <polygon points="10,0 13,5 7,5" fill="#1E293B" />
      </g>
      <text
        x="40"
        y="29"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="2"
      >
        PARKER
      </text>
    </svg>
  ),
  'coca-cola': () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Coca-Cola">
      <rect x="12" y="7" width="141" height="32" rx="16" fill="#E11D48" />
      <path d="M26,33 Q82,29 138,33" fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.9" />
      <text
        x="82.5"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, Times New Roman, serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="22"
      >
        Coca-Cola
      </text>
    </svg>
  ),
  britannia: () => (
    <svg viewBox="0 0 170 48" className="h-10 w-full max-w-[138px]" role="img" aria-label="BRITANNIA">
      <rect x="10" y="7" width="150" height="29" rx="7" fill="#B91C1C" />
      <rect x="10" y="34" width="150" height="5.5" rx="2.5" fill="#15803D" />
      <text
        x="85"
        y="27"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.3"
      >
        BRITANNIA
      </text>
    </svg>
  ),
  nestle: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Nestlé">
      <g transform="translate(12, 10)" stroke="#0369A1" fill="none" strokeWidth="1.9">
        <path d="M3,17 Q14,25 25,17 Q14,21 3,17 Z" />
        <circle cx="10" cy="11" r="2.2" fill="#0369A1" />
        <circle cx="18" cy="10" r="2.8" fill="#0369A1" />
      </g>
      <text
        x="43"
        y="29"
        fill="#0369A1"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="-0.5"
      >
        Nestlé
      </text>
    </svg>
  ),
  bisleri: () => (
    <svg viewBox="0 0 165 46" className="h-9 w-full max-w-[132px]" role="img" aria-label="Bisleri">
      <g transform="translate(14, 11)">
        <path d="M9,2 C5,9 2,13 2,17 A7,7 0 0,0 16,17 C16,13 13,9 9,2 Z" fill="#047857" />
        <path d="M6,18 Q9,21 12,17" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <text
        x="38"
        y="29"
        fill="#047857"
        fontFamily="Georgia, serif"
        fontWeight="900"
        fontSize="24"
      >
        Bisleri
      </text>
    </svg>
  ),
  pepsi: () => (
    <svg viewBox="0 0 155 46" className="h-9 w-full max-w-[126px]" role="img" aria-label="pepsi">
      <g transform="translate(14, 9)">
        <circle cx="14" cy="14" r="13" fill="#004B93" />
        <path d="M2,11 A12.5,12.5 0 0,1 26,11 Q14,6 2,11 Z" fill="#E32934" />
        <path d="M2,13 Q14,9 26,13 Q14,19 2,13 Z" fill="#FFFFFF" />
      </g>
      <text
        x="48"
        y="29"
        fill="#004B93"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="-0.6"
      >
        pepsi
      </text>
    </svg>
  ),
  unibic: () => (
    <svg viewBox="0 0 160 48" className="h-10 w-full max-w-[130px]" role="img" aria-label="UNIBIC Cookies">
      <rect x="20" y="5" width="120" height="27" rx="13.5" fill="#B91C1C" />
      <circle cx="35" cy="18.5" r="7" fill="#FDE68A" />
      <circle cx="33" cy="17" r="1.2" fill="#78350F" />
      <circle cx="37" cy="20" r="1.2" fill="#78350F" />
      <text
        x="90"
        y="24"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="1"
      >
        UNIBIC
      </text>
      <text
        x="80"
        y="43"
        textAnchor="middle"
        fill="#991B1B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="9.5"
        letterSpacing="1.8"
      >
        COOKIES
      </text>
    </svg>
  ),
  itc: () => (
    <svg viewBox="0 0 175 46" className="h-9 w-full max-w-[140px]" role="img" aria-label="ITC Limited">
      <g transform="translate(10, 9)">
        <polygon points="14,1 27,25 1,25" fill="none" stroke="#0F172A" strokeWidth="2.5" />
        <text
          x="14"
          y="21"
          textAnchor="middle"
          fill="#0F172A"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="900"
          fontSize="8.5"
        >
          ITC
        </text>
      </g>
      <text
        x="45"
        y="28"
        fill="#0F172A"
        fontFamily="Georgia, serif"
        fontWeight="800"
        fontSize="19"
      >
        ITC Limited
      </text>
    </svg>
  ),
  aquafina: () => (
    <svg viewBox="0 0 170 46" className="h-9 w-full max-w-[136px]" role="img" aria-label="AQUAFINA">
      <g transform="translate(12, 10)">
        <polygon points="10,2 18,18 2,18" fill="#0284C7" opacity="0.25" />
        <polyline points="2,18 10,4 16,13 21,8 26,18" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <text
        x="42"
        y="28"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1"
      >
        AQUAFINA
      </text>
    </svg>
  ),
};

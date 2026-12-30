import type { ReactNode } from 'react';
import type { CustomerBrand } from '@/features/home/customerBrandList';

const CUSTOMER_SVG_MAP: Record<string, () => ReactNode> = {
  cbre: () => (
    <svg viewBox="0 0 180 54" className="h-11 w-full max-w-[168px]" role="img" aria-label="CBRE">
      <text
        x="90"
        y="37"
        textAnchor="middle"
        fill="#006A4D"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="31"
        letterSpacing="1.2"
      >
        CBRE
      </text>
    </svg>
  ),
  embassy: () => (
    <svg viewBox="0 0 180 62" className="h-12 w-full max-w-[168px]" role="img" aria-label="EMBASSY">
      <polygon points="90,5 70,38 110,38" fill="#111827" />
      <polygon points="90,14 78,36 93,36" fill="#D4AF37" />
      <polygon points="90,22 83,36 90,36" fill="#FFFFFF" />
      <text
        x="90"
        y="55"
        textAnchor="middle"
        fill="#B4860B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="14"
        letterSpacing="2.4"
      >
        EMBASSY
      </text>
    </svg>
  ),
  sodexo: () => (
    <svg viewBox="0 0 180 58" className="h-12 w-full max-w-[168px]" role="img" aria-label="sodexo">
      <g transform="translate(128, 12)">
        <path
          d="M0,-7 L1.7,-1.8 L7,-1.8 L2.7,1.4 L4.4,6.5 L0,3.4 L-4.4,6.5 L-2.7,1.4 L-7,-1.8 L-1.7,-1.8 Z"
          fill="#2563EB"
        />
      </g>
      <text
        x="86"
        y="36"
        textAnchor="middle"
        fill="#283583"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="27"
        letterSpacing="-0.5"
      >
        sodexo
      </text>
      <path d="M38,41 Q86,52 134,40" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  ),
  firstsource: () => (
    <svg viewBox="0 0 190 60" className="h-12 w-full max-w-[176px]" role="img" aria-label="firstsource">
      <path d="M62,22 C86,5 124,6 142,20 C120,12 88,12 62,22 Z" fill="#F97316" />
      <path d="M74,25 C98,13 128,14 146,24 C124,19 98,19 74,25 Z" fill="#64748B" />
      <text
        x="95"
        y="46"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="800"
        fontSize="23"
        letterSpacing="-0.4"
      >
        firstsource
      </text>
    </svg>
  ),
  lowes: () => (
    <svg viewBox="0 0 180 58" className="h-12 w-full max-w-[168px]" role="img" aria-label="LOWE'S">
      <polygon points="90,5 158,20 158,52 22,52 22,20" fill="#004990" />
      <polyline points="26,22 90,8 154,22" fill="none" stroke="#93C5FD" strokeWidth="1.5" opacity="0.55" />
      <text
        x="90"
        y="42"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="23"
        letterSpacing="0.8"
      >
        LOWE&apos;S
      </text>
    </svg>
  ),
  brookfield: () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="Brookfield Properties">
      <text
        x="92.5"
        y="26"
        textAnchor="middle"
        fill="#0F294A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.3"
      >
        Brookfield
      </text>
      <text
        x="92.5"
        y="46"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="600"
        fontSize="16"
        letterSpacing="0.3"
      >
        Properties
      </text>
    </svg>
  ),
  tcfm: () => (
    <svg viewBox="0 0 185 54" className="h-11 w-full max-w-[172px]" role="img" aria-label="TC FM">
      <text
        x="52"
        y="36"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="26"
      >
        TC
      </text>
      <path d="M98,11 L79,27 L98,43 L87,27 Z" fill="#283583" />
      <path d="M104,15 L91,27 L104,39 L97,27 Z" fill="#DC2626" />
      <text
        x="136"
        y="36"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="26"
      >
        FM
      </text>
    </svg>
  ),
  iss: () => (
    <svg viewBox="0 0 150 64" className="h-12 w-full max-w-[144px]" role="img" aria-label="ISS">
      <circle cx="75" cy="32" r="27" fill="#002D72" />
      <text
        x="73"
        y="41"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="27"
        letterSpacing="0.5"
      >
        ISS
      </text>
    </svg>
  ),
  huron: () => (
    <svg viewBox="0 0 185 54" className="h-11 w-full max-w-[174px]" role="img" aria-label="HURON">
      <rect x="14" y="10" width="34" height="34" rx="8" fill="none" stroke="#0F294A" strokeWidth="3.5" />
      <path d="M24,18 V36 M38,18 V36 M24,27 H38" stroke="#0284C7" strokeWidth="3.8" strokeLinecap="round" />
      <text
        x="58"
        y="35"
        fill="#0F294A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="1"
      >
        HURON
      </text>
    </svg>
  ),
  hbc: () => (
    <svg viewBox="0 0 170 58" className="h-12 w-full max-w-[162px]" role="img" aria-label="HBC">
      <path
        d="M18,12 Q54,6 86,12 Q120,18 152,11 L152,46 Q120,52 86,46 Q54,40 18,46 Z"
        fill="#0F294A"
      />
      <text
        x="85"
        y="38"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="26"
        letterSpacing="2"
      >
        HBC
      </text>
    </svg>
  ),
  cushman: () => (
    <svg viewBox="0 0 200 56" className="h-12 w-full max-w-[186px]" role="img" aria-label="Cushman & Wakefield">
      <g fill="#C8102E">
        <rect x="14" y="23" width="5" height="20" rx="1" />
        <rect x="21" y="17" width="5" height="26" rx="1" />
        <rect x="28" y="10" width="5" height="33" rx="1" />
        <rect x="35" y="15" width="5" height="28" rx="1" />
        <rect x="42" y="21" width="5" height="22" rx="1" />
      </g>
      <text
        x="56"
        y="26"
        fill="#1F2937"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="14.5"
        letterSpacing="0.8"
      >
        CUSHMAN &amp;
      </text>
      <text
        x="56"
        y="43"
        fill="#1F2937"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="14.5"
        letterSpacing="0.8"
      >
        WAKEFIELD
      </text>
    </svg>
  ),
  irep: () => (
    <svg viewBox="0 0 185 56" className="h-12 w-full max-w-[174px]" role="img" aria-label="IREP">
      <polygon points="22,12 42,27 22,42" fill="#C8102E" />
      <polygon points="48,12 28,27 48,42" fill="#64748B" opacity="0.85" />
      <text
        x="60"
        y="34"
        fill="#334155"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="26"
        letterSpacing="2"
      >
        IREP
      </text>
      <text
        x="96"
        y="49"
        textAnchor="middle"
        fill="#64748B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="600"
        fontSize="7"
        letterSpacing="0.6"
      >
        INTEGRATED REAL ESTATE SERVICES
      </text>
    </svg>
  ),
  murugappa: () => (
    <svg viewBox="0 0 185 60" className="h-12 w-full max-w-[172px]" role="img" aria-label="murugappa">
      <g transform="translate(92, 21)" stroke="#B91C1C" strokeWidth="1.8" fill="none">
        <circle cx="0" cy="0" r="10" />
        <circle cx="0" cy="0" r="4" fill="#B91C1C" />
        <line x1="0" y1="-15" x2="0" y2="15" />
        <line x1="-15" y1="0" x2="15" y2="0" />
        <line x1="-10.5" y1="-10.5" x2="10.5" y2="10.5" />
        <line x1="10.5" y1="-10.5" x2="-10.5" y2="10.5" />
      </g>
      <text
        x="92"
        y="51"
        textAnchor="middle"
        fill="#991B1B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="16.5"
        letterSpacing="0.4"
      >
        murugappa
      </text>
    </svg>
  ),
  tivo: () => (
    <svg viewBox="0 0 180 56" className="h-11 w-full max-w-[168px]" role="img" aria-label="TIVO">
      <g transform="translate(22, 11)">
        <line x1="10" y1="6" x2="4" y2="-2" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="18" y1="6" x2="24" y2="-2" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="0" y="6" width="28" height="24" rx="6" fill="#111827" />
        <circle cx="9.5" cy="18" r="2.2" fill="#FFFFFF" />
        <circle cx="18.5" cy="18" r="2.2" fill="#FFFFFF" />
        <path d="M9.5,24 Q14,27 18.5,24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <text
        x="62"
        y="37"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="1.2"
      >
        TIVO
      </text>
    </svg>
  ),
  soprasteria: () => (
    <svg viewBox="0 0 195 54" className="h-11 w-full max-w-[178px]" role="img" aria-label="sopra steria">
      <text
        x="48"
        y="34"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="22"
      >
        sopra
      </text>
      <polygon points="96,17 107,27 96,37 85,27" fill="#DC2626" />
      <polygon points="96,21 102,27 96,33 90,27" fill="#F97316" />
      <text
        x="145"
        y="34"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="22"
      >
        steria
      </text>
    </svg>
  ),
  rmz: () => (
    <svg viewBox="0 0 190 58" className="h-12 w-full max-w-[176px]" role="img" aria-label="RMZ CORP">
      <rect
        x="16"
        y="9"
        width="158"
        height="40"
        rx="20"
        fill="none"
        stroke="#C8102E"
        strokeWidth="2.8"
      />
      <text
        x="95"
        y="36"
        textAnchor="middle"
        fill="#C8102E"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="1.4"
      >
        RMZ CORP
      </text>
    </svg>
  ),
  denali: () => (
    <svg viewBox="0 0 180 54" className="h-11 w-full max-w-[168px]" role="img" aria-label="Denali">
      <text
        x="90"
        y="36"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="29"
        letterSpacing="-0.5"
      >
        Denali
      </text>
      <circle cx="144" cy="29" r="3" fill="#B45309" />
    </svg>
  ),
  capitaland: () => (
    <svg viewBox="0 0 195 58" className="h-12 w-full max-w-[180px]" role="img" aria-label="CapitaLand">
      <path d="M52,19 Q97,4 146,18 Q98,12 52,19 Z" fill="#0D9488" />
      <text
        x="97"
        y="40"
        textAnchor="middle"
        fill="#0F294A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="-0.3"
      >
        Capita<tspan fill="#0D9488">Land</tspan>
      </text>
    </svg>
  ),
  phonepe: () => (
    <svg viewBox="0 0 185 56" className="h-11 w-full max-w-[172px]" role="img" aria-label="PhonePe">
      <circle cx="34" cy="28" r="17" fill="#5F259F" />
      <text
        x="34"
        y="35"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
      >
        पे
      </text>
      <text
        x="60"
        y="36"
        fill="#5F259F"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="23"
        letterSpacing="-0.4"
      >
        PhonePe
      </text>
    </svg>
  ),
  axtria: () => (
    <svg viewBox="0 0 190 58" className="h-12 w-full max-w-[176px]" role="img" aria-label="AXTRIA">
      <path d="M36,41 L49,10 L62,41" fill="none" stroke="#6E7B42" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M32,30 Q52,20 74,29" fill="none" stroke="#84A93C" strokeWidth="2.8" strokeLinecap="round" />
      <text
        x="114"
        y="34"
        textAnchor="middle"
        fill="#6E7B42"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.8"
      >
        XTRIA
      </text>
      <text
        x="105"
        y="48"
        textAnchor="middle"
        fill="#64748B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="7.5"
        letterSpacing="1.2"
      >
        INGENIOUS INSIGHTS
      </text>
    </svg>
  ),
  efs: () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="EFS Facilities Services">
      <text
        x="34"
        y="34"
        fill="#0F294A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="0.5"
      >
        EFS
      </text>
      <polygon points="94,14 114,24 94,34 102,24" fill="#84CC16" />
      <polygon points="106,16 124,24 106,32 113,24" fill="#0F294A" />
      <text
        x="92"
        y="48"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1"
      >
        FACILITIES SERVICES
      </text>
    </svg>
  ),
  'tata-tce': () => (
    <svg viewBox="0 0 210 60" className="h-12 w-full max-w-[192px]" role="img" aria-label="TATA Consulting Engineers Limited">
      <ellipse cx="105" cy="17" rx="18" ry="11" fill="none" stroke="#1D4ED8" strokeWidth="2.8" />
      <path d="M95,14 H115 M105,14 V26" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
      <text
        x="105"
        y="39"
        textAnchor="middle"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="14"
        letterSpacing="2"
      >
        TATA
      </text>
      <text
        x="105"
        y="52"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="0.4"
      >
        TATA CONSULTING ENGINEERS LIMITED
      </text>
    </svg>
  ),
  ascendas: () => (
    <svg viewBox="0 0 180 60" className="h-12 w-full max-w-[168px]" role="img" aria-label="ascendas">
      <path
        d="M74,31 C80,14 91,7 96,10 C102,13 96,26 105,31"
        fill="none"
        stroke="#0D9488"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path d="M79,25 Q93,21 102,25" fill="none" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" />
      <text
        x="90"
        y="49"
        textAnchor="middle"
        fill="#0F766E"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="0.5"
      >
        ascendas
      </text>
    </svg>
  ),
  axa: () => (
    <svg viewBox="0 0 140 60" className="h-12 w-full max-w-[136px]" role="img" aria-label="AXA">
      <rect x="44" y="6" width="52" height="48" rx="4" fill="#00008F" />
      <line x1="78" y1="6" x2="96" y2="24" stroke="#DC2626" strokeWidth="5.5" />
      <line x1="65" y1="54" x2="96" y2="12" stroke="#DC2626" strokeWidth="4.2" />
      <text
        x="67"
        y="40"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="0.5"
      >
        AXA
      </text>
    </svg>
  ),
  itron: () => (
    <svg viewBox="0 0 175 56" className="h-11 w-full max-w-[164px]" role="img" aria-label="Itron">
      <path d="M98,17 Q109,12 117,19" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
      <text
        x="87.5"
        y="39"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="30"
        letterSpacing="-0.5"
      >
        Itron
      </text>
    </svg>
  ),
  gsh: () => (
    <svg viewBox="0 0 180 56" className="h-11 w-full max-w-[168px]" role="img" aria-label="GSH">
      <polygon points="34,42 46,12 56,12 44,42" fill="#DC2626" />
      <polygon points="50,42 62,12 71,12 59,42" fill="#1E3A8A" />
      <text
        x="110"
        y="39"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="30"
        letterSpacing="0.5"
      >
        GSH
      </text>
    </svg>
  ),
  hcg: () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="HCG Hospitals">
      <g transform="translate(36, 28)">
        <circle cx="0" cy="-10" r="6" fill="#EC4899" opacity="0.9" />
        <circle cx="10" cy="-2" r="6" fill="#F59E0B" opacity="0.9" />
        <circle cx="6" cy="9" r="6" fill="#10B981" opacity="0.9" />
        <circle cx="-6" cy="9" r="6" fill="#3B82F6" opacity="0.9" />
        <circle cx="-10" cy="-2" r="6" fill="#8B5CF6" opacity="0.9" />
        <circle cx="0" cy="1" r="4" fill="#FFFFFF" />
      </g>
      <text
        x="62"
        y="30"
        fill="#1E40AF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="0.5"
      >
        HCG
      </text>
      <text
        x="63"
        y="46"
        fill="#0F766E"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="12"
      >
        Hospitals
      </text>
    </svg>
  ),
  aig: () => (
    <svg viewBox="0 0 165 56" className="h-11 w-full max-w-[154px]" role="img" aria-label="AIG">
      <rect
        x="26"
        y="8"
        width="113"
        height="40"
        rx="3"
        fill="#EFF8FF"
        stroke="#0067B1"
        strokeWidth="3.5"
      />
      <text
        x="82.5"
        y="38"
        textAnchor="middle"
        fill="#0067B1"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="2"
      >
        AIG
      </text>
    </svg>
  ),
  flipkart: () => (
    <svg viewBox="0 0 195 56" className="h-11 w-full max-w-[178px]" role="img" aria-label="Flipkart">
      <text
        x="72"
        y="36"
        textAnchor="middle"
        fill="#2874F0"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="25"
        letterSpacing="-0.4"
      >
        Flipkart
      </text>
      <g transform="translate(136, 12)">
        <path d="M8,6 A5,5 0 0,1 18,6" fill="none" stroke="#FACC15" strokeWidth="2.4" />
        <rect x="2" y="7" width="22" height="24" rx="4" fill="#FACC15" />
        <text
          x="13"
          y="25"
          textAnchor="middle"
          fill="#2874F0"
          fontFamily="Inter, Arial, sans-serif"
          fontStyle="italic"
          fontWeight="900"
          fontSize="18"
        >
          f
        </text>
      </g>
    </svg>
  ),
  hmshost: () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="HMS HOST">
      <path d="M22,22 Q92,10 162,22 Q92,16 22,22 Z" fill="#CA8A04" />
      <text
        x="92.5"
        y="36"
        textAnchor="middle"
        fill="#0F294A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.6"
      >
        HMS
      </text>
      <text
        x="92.5"
        y="50"
        textAnchor="middle"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="11.5"
        letterSpacing="3.4"
      >
        HOST
      </text>
    </svg>
  ),
  simpliwork: () => (
    <svg viewBox="0 0 185 54" className="h-11 w-full max-w-[172px]" role="img" aria-label="simpliwork">
      <text
        x="92.5"
        y="34"
        textAnchor="middle"
        fill="#111827"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-0.6"
      >
        simpliwork
      </text>
      <rect x="64" y="41" width="56" height="3.2" rx="1.6" fill="#0284C7" />
    </svg>
  ),
  'tata-consulting': () => (
    <svg viewBox="0 0 190 60" className="h-12 w-full max-w-[176px]" role="img" aria-label="TATA Consulting">
      <ellipse cx="95" cy="17" rx="18" ry="11" fill="none" stroke="#1D4ED8" strokeWidth="2.8" />
      <path d="M85,14 H105 M95,14 V26" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
      <text
        x="95"
        y="40"
        textAnchor="middle"
        fill="#1D4ED8"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="15"
        letterSpacing="2"
      >
        TATA
      </text>
      <text
        x="95"
        y="52"
        textAnchor="middle"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="0.8"
      >
        TATA CONSULTING
      </text>
    </svg>
  ),
  fiserv: () => (
    <svg viewBox="0 0 175 56" className="h-11 w-full max-w-[164px]" role="img" aria-label="fiserv.">
      <text
        x="87.5"
        y="38"
        textAnchor="middle"
        fill="#FF6600"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="31"
        letterSpacing="-0.8"
      >
        fiserv.
      </text>
    </svg>
  ),
  envestnet: () => (
    <svg viewBox="0 0 195 58" className="h-12 w-full max-w-[180px]" role="img" aria-label="ENVESTNET YODLEE">
      <g transform="translate(16, 12)">
        <polygon points="0,4 18,4 26,11 8,11" fill="#0284C7" />
        <polygon points="0,14 26,14 18,21 0,21" fill="#1E3A8A" />
        <polygon points="0,24 18,24 26,31 8,31" fill="#38BDF8" />
      </g>
      <text
        x="52"
        y="29"
        fill="#0284C7"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="0.6"
      >
        ENVESTNET
      </text>
      <text
        x="52"
        y="46"
        fill="#475569"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="12"
        letterSpacing="2.4"
      >
        YODLEE
      </text>
    </svg>
  ),
  odessa: () => (
    <svg viewBox="0 0 175 54" className="h-11 w-full max-w-[164px]" role="img" aria-label="odessa">
      <text
        x="87.5"
        y="35"
        textAnchor="middle"
        fill="#0095D9"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.4"
      >
        odessa
      </text>
      <rect x="44" y="39" width="16" height="3.2" rx="1.6" fill="#0095D9" />
    </svg>
  ),
  brigade: () => (
    <svg viewBox="0 0 185 56" className="h-11 w-full max-w-[172px]" role="img" aria-label="BRIGADE">
      <g transform="translate(16, 12)">
        <circle cx="23" cy="6" r="5" fill="#FACC15" />
        <rect x="0" y="6" width="14" height="3.2" fill="#1E3A8A" />
        <rect x="0" y="12" width="17" height="3.2" fill="#1E3A8A" />
        <rect x="0" y="18" width="21" height="3.2" fill="#1E3A8A" />
        <rect x="0" y="24" width="25" height="3.2" fill="#1E3A8A" />
        <rect x="0" y="30" width="29" height="3.2" fill="#1E3A8A" />
      </g>
      <text
        x="56"
        y="36"
        fill="#1E3A8A"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1"
      >
        BRIGADE
      </text>
    </svg>
  ),
  puravankara: () => (
    <svg viewBox="0 0 190 54" className="h-11 w-full max-w-[176px]" role="img" aria-label="PURAVANKARA">
      <text
        x="95"
        y="34"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="1.6"
      >
        PURAVANKARA
      </text>
    </svg>
  ),
  'godrej-prop': () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="Godrej">
      <text
        x="92.5"
        y="36"
        textAnchor="middle"
        fill="#BE123C"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="31"
        letterSpacing="-0.5"
      >
        Godrej
      </text>
      <path d="M44,44 Q92,50 142,42" fill="none" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  ),
  fpms: () => (
    <svg viewBox="0 0 175 60" className="h-12 w-full max-w-[164px]" role="img" aria-label="FPMS">
      <path d="M62,16 L87.5,24 L113,16 L99,28 L108,33 L87.5,29 L67,33 L76,28 Z" fill="#9A6B2F" />
      <circle cx="87.5" cy="14" r="4" fill="#9A6B2F" />
      <text
        x="87.5"
        y="49"
        textAnchor="middle"
        fill="#334155"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="2.2"
      >
        FPMS
      </text>
    </svg>
  ),
  nutanix: () => (
    <svg viewBox="0 0 185 54" className="h-11 w-full max-w-[172px]" role="img" aria-label="NUTANIX">
      <text
        x="86"
        y="35"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="1.8"
      >
        NUTANIX
      </text>
      <circle cx="155" cy="31" r="4" fill="#84CC16" />
    </svg>
  ),
  mantri: () => (
    <svg viewBox="0 0 175 60" className="h-12 w-full max-w-[164px]" role="img" aria-label="MANTRI">
      <circle cx="87.5" cy="21" r="14" fill="#C8102E" />
      <path d="M79,26 Q83,15 88,22 Q92,15 96,26" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      <text
        x="87.5"
        y="50"
        textAnchor="middle"
        fill="#991B1B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="14.5"
        letterSpacing="2"
      >
        mantri
      </text>
    </svg>
  ),
  orion: () => (
    <svg viewBox="0 0 185 58" className="h-12 w-full max-w-[172px]" role="img" aria-label="Orion">
      <path d="M40,29 A18,10 -18 1,1 74,21" fill="none" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
      <text
        x="105"
        y="33"
        textAnchor="middle"
        fill="#B45309"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
      >
        Orion
      </text>
      <text
        x="96"
        y="48"
        textAnchor="middle"
        fill="#64748B"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="7.5"
        letterSpacing="0.8"
      >
        PROPERTY MANAGEMENT
      </text>
    </svg>
  ),
  lulu: () => (
    <svg viewBox="0 0 170 58" className="h-12 w-full max-w-[162px]" role="img" aria-label="LuLu">
      <path d="M76,8 C92,5 102,14 96,24 C90,26 78,24 72,18 Z" fill="#DC2626" />
      <path d="M80,12 C88,10 93,15 90,20" fill="none" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
      <text
        x="85"
        y="46"
        textAnchor="middle"
        fill="#15803D"
        fontFamily="Inter, Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="24"
        letterSpacing="0.5"
      >
        LuLu
      </text>
    </svg>
  ),
};

export function CustomerLogoGraphic({ customer }: { customer: CustomerBrand }) {
  const renderCustom = CUSTOMER_SVG_MAP[customer.id];
  if (renderCustom) {
    return <>{renderCustom()}</>;
  }

  return (
    <span className="text-xl font-black tracking-tight text-[#182B49]">
      {customer.name}
    </span>
  );
}

export interface ServiceThemeConfig {
  tag: string;
  accentHex: string;
  accentSoft: string;
  ringColor: string;
  cardSurfaceClass: string;
  badgeSurfaceClass: string;
  heroFrameClass: string;
  heroPillClass: string;
  patternStyle: string;
}

export const DEFAULT_SERVICE_THEME: ServiceThemeConfig = {
  tag: 'INTEGRATED FACILITY EXECUTION',
  accentHex: '#D4AF37',
  accentSoft: 'rgba(212, 175, 55, 0.22)',
  ringColor: 'rgba(212, 175, 55, 0.55)',
  cardSurfaceClass:
    'border-[#D4AF37]/40 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_52%),linear-gradient(135deg,#FFFFFF_0%,#FBF8EE_100%)] dark:border-[#D4AF37]/45 dark:bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_55%),linear-gradient(135deg,#101D33_0%,#0B1526_100%)]',
  badgeSurfaceClass:
    'border-[#D4AF37]/60 bg-[radial-gradient(circle_at_30%_22%,#FFFFFF_0%,#FAF3DD_62%,#F0DFAC_100%)] dark:border-[#D4AF37]/65 dark:bg-[radial-gradient(circle_at_30%_22%,#1E355B_0%,#132440_68%,#0B1526_100%)]',
  heroFrameClass:
    'border-[#D4AF37]/70 bg-[#0D182C] shadow-[0_24px_56px_rgba(24,43,73,0.28)]',
  heroPillClass:
    'border-[#D4AF37]/55 bg-[#FFF8E7] text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]',
  patternStyle:
    'radial-gradient(rgba(24,43,73,0.06) 1px, transparent 1px)',
};

export const SERVICE_3D_THEMES: Record<string, ServiceThemeConfig> = {
  'electricals-electronics': {
    tag: 'HIGH-VOLTAGE & LIGHTING SYSTEMS',
    accentHex: '#D4AF37',
    accentSoft: 'rgba(245, 196, 66, 0.24)',
    ringColor: 'rgba(212, 175, 55, 0.72)',
    cardSurfaceClass:
      'border-[#D4AF37]/45 bg-[radial-gradient(circle_at_88%_14%,rgba(245,208,92,0.16),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#FFFDF5_55%,#F6F1E0_100%)] dark:border-[#D4AF37]/50 dark:bg-[radial-gradient(circle_at_88%_14%,rgba(212,175,55,0.18),transparent_52%),linear-gradient(135deg,#111F38_0%,#0A1426_100%)]',
    badgeSurfaceClass:
      'border-[#D4AF37]/75 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#FFF7DF_58%,#F3E1AC_100%)] dark:border-[#F5E08E]/70 dark:bg-[radial-gradient(circle_at_30%_20%,#203760_0%,#142646_68%,#0B1628_100%)]',
    heroFrameClass:
      'border-[#D4AF37]/80 bg-[#0D192F] shadow-[0_24px_56px_rgba(212,175,55,0.24)]',
    heroPillClass:
      'border-[#D4AF37]/60 bg-[#FFF8E7] text-[#8A6811] dark:bg-[#192D4E] dark:text-[#F5E08E]',
    patternStyle:
      'linear-gradient(90deg, rgba(212,175,55,0.07) 1px, transparent 1px), linear-gradient(rgba(212,175,55,0.07) 1px, transparent 1px)',
  },
  plumbing: {
    tag: 'HYDRO & UTILITY PIPING NETWORKS',
    accentHex: '#0EA5E9',
    accentSoft: 'rgba(14, 165, 233, 0.2)',
    ringColor: 'rgba(14, 165, 233, 0.65)',
    cardSurfaceClass:
      'border-[#0EA5E9]/35 bg-[radial-gradient(circle_at_86%_15%,rgba(14,165,233,0.13),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F4FAFF_60%,#EAF5FD_100%)] dark:border-[#38BDF8]/40 dark:bg-[radial-gradient(circle_at_86%_15%,rgba(14,165,233,0.18),transparent_50%),linear-gradient(135deg,#0D2038_0%,#081424_100%)]',
    badgeSurfaceClass:
      'border-[#0EA5E9]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#EBF7FF_60%,#D3EDFD_100%)] dark:border-[#38BDF8]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#153459_0%,#0F243F_68%,#091628_100%)]',
    heroFrameClass:
      'border-[#0EA5E9]/70 bg-[#081A2E] shadow-[0_24px_56px_rgba(14,165,233,0.22)]',
    heroPillClass:
      'border-[#0EA5E9]/45 bg-[#EFF8FF] text-[#0369A1] dark:bg-[#0E2742] dark:text-[#7DD3FC]',
    patternStyle:
      'radial-gradient(rgba(14,165,233,0.09) 1.25px, transparent 1.25px)',
  },
  carpentry: {
    tag: 'PRECISION JOINERY & FIT-OUTS',
    accentHex: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.2)',
    ringColor: 'rgba(217, 119, 6, 0.6)',
    cardSurfaceClass:
      'border-[#D97706]/35 bg-[radial-gradient(circle_at_88%_16%,rgba(217,119,6,0.12),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#FFF9F2_60%,#F9EFE2_100%)] dark:border-[#F59E0B]/40 dark:bg-[radial-gradient(circle_at_88%_16%,rgba(217,119,6,0.16),transparent_50%),linear-gradient(135deg,#1B1C2D_0%,#0F1422_100%)]',
    badgeSurfaceClass:
      'border-[#D97706]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#FEF3E2_60%,#F8DFBE_100%)] dark:border-[#F59E0B]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#2A283E_0%,#1A1B2E_68%,#101322_100%)]',
    heroFrameClass:
      'border-[#D97706]/70 bg-[#181726] shadow-[0_24px_56px_rgba(217,119,6,0.22)]',
    heroPillClass:
      'border-[#D97706]/45 bg-[#FFF7ED] text-[#B45309] dark:bg-[#2A2018] dark:text-[#FCD34D]',
    patternStyle:
      'repeating-linear-gradient(45deg, rgba(217,119,6,0.045) 0 1px, transparent 1px 18px)',
  },
  painting: {
    tag: 'ARCHITECTURAL & PROTECTIVE COATINGS',
    accentHex: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.2)',
    ringColor: 'rgba(16, 185, 129, 0.62)',
    cardSurfaceClass:
      'border-[#10B981]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(16,185,129,0.12),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F3FCF8_60%,#E9F8F1_100%)] dark:border-[#34D399]/40 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(16,185,129,0.16),transparent_50%),linear-gradient(135deg,#0D232E_0%,#091620_100%)]',
    badgeSurfaceClass:
      'border-[#10B981]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#EAFAF3_60%,#CFF3E3_100%)] dark:border-[#34D399]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#14383F_0%,#0E262E_68%,#091820_100%)]',
    heroFrameClass:
      'border-[#10B981]/70 bg-[#0A2029] shadow-[0_24px_56px_rgba(16,185,129,0.2)]',
    heroPillClass:
      'border-[#10B981]/45 bg-[#ECFDF5] text-[#047857] dark:bg-[#0D2A2E] dark:text-[#6EE7B7]',
    patternStyle:
      'radial-gradient(rgba(16,185,129,0.09) 1.25px, transparent 1.25px)',
  },
  welding: {
    tag: 'ARC WELDING & STRUCTURAL JOINTS',
    accentHex: '#F97316',
    accentSoft: 'rgba(249, 115, 22, 0.22)',
    ringColor: 'rgba(249, 115, 22, 0.68)',
    cardSurfaceClass:
      'border-[#F97316]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(249,115,22,0.13),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#FFF7F1_60%,#FDECE0_100%)] dark:border-[#FB923C]/45 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(249,115,22,0.18),transparent_50%),linear-gradient(135deg,#1D192B_0%,#111220_100%)]',
    badgeSurfaceClass:
      'border-[#F97316]/60 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#FFF1E6_60%,#FCDCC4_100%)] dark:border-[#FB923C]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#30253A_0%,#1F1929_68%,#12101D_100%)]',
    heroFrameClass:
      'border-[#F97316]/75 bg-[#1B1626] shadow-[0_24px_56px_rgba(249,115,22,0.22)]',
    heroPillClass:
      'border-[#F97316]/45 bg-[#FFF7ED] text-[#C2410C] dark:bg-[#2C1D1B] dark:text-[#FDBA74]',
    patternStyle:
      'linear-gradient(135deg, rgba(249,115,22,0.055) 1px, transparent 1px), linear-gradient(45deg, rgba(249,115,22,0.04) 1px, transparent 1px)',
  },
  fabrication: {
    tag: 'CUSTOM METAL & CNC ENGINEERING',
    accentHex: '#3B82F6',
    accentSoft: 'rgba(59, 130, 246, 0.2)',
    ringColor: 'rgba(59, 130, 246, 0.65)',
    cardSurfaceClass:
      'border-[#3B82F6]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(59,130,246,0.12),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F4F8FF_60%,#EAF0FC_100%)] dark:border-[#60A5FA]/40 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(59,130,246,0.17),transparent_50%),linear-gradient(135deg,#111D38_0%,#0A1224_100%)]',
    badgeSurfaceClass:
      'border-[#3B82F6]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#ECF2FE_60%,#D6E4FD_100%)] dark:border-[#60A5FA]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#1A2F58_0%,#122140_68%,#0A1326_100%)]',
    heroFrameClass:
      'border-[#3B82F6]/70 bg-[#0D1A35] shadow-[0_24px_56px_rgba(59,130,246,0.22)]',
    heroPillClass:
      'border-[#3B82F6]/45 bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#13254A] dark:text-[#93C5FD]',
    patternStyle:
      'linear-gradient(90deg, rgba(59,130,246,0.065) 1px, transparent 1px), linear-gradient(rgba(59,130,246,0.065) 1px, transparent 1px)',
  },
  civil: {
    tag: 'STRUCTURAL & INFRASTRUCTURE CIVIL',
    accentHex: '#6366F1',
    accentSoft: 'rgba(99, 102, 241, 0.2)',
    ringColor: 'rgba(99, 102, 241, 0.6)',
    cardSurfaceClass:
      'border-[#6366F1]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(99,102,241,0.11),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F6F7FE_60%,#ECEEFD_100%)] dark:border-[#818CF8]/40 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(99,102,241,0.16),transparent_50%),linear-gradient(135deg,#141B38_0%,#0C1226_100%)]',
    badgeSurfaceClass:
      'border-[#6366F1]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#F0F1FE_60%,#DCE0FC_100%)] dark:border-[#818CF8]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#1E2750_0%,#141B3B_68%,#0B1024_100%)]',
    heroFrameClass:
      'border-[#6366F1]/70 bg-[#121836] shadow-[0_24px_56px_rgba(99,102,241,0.22)]',
    heroPillClass:
      'border-[#6366F1]/45 bg-[#EEF2FF] text-[#4338CA] dark:bg-[#19204A] dark:text-[#A5B4FC]',
    patternStyle:
      'linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px)',
  },
  'toughened-glass': {
    tag: 'CRYSTAL ARCHITECTURAL GLAZING',
    accentHex: '#06B6D4',
    accentSoft: 'rgba(6, 182, 212, 0.22)',
    ringColor: 'rgba(6, 182, 212, 0.68)',
    cardSurfaceClass:
      'border-[#06B6D4]/38 bg-[radial-gradient(circle_at_88%_15%,rgba(6,182,212,0.13),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F1FCFE_60%,#E4F7FA_100%)] dark:border-[#22D3EE]/45 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(6,182,212,0.18),transparent_50%),linear-gradient(135deg,#0C2338_0%,#081523_100%)]',
    badgeSurfaceClass:
      'border-[#06B6D4]/60 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#E9FAFD_60%,#CEF3FA_100%)] dark:border-[#22D3EE]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#133A53_0%,#0D273A_68%,#071724_100%)]',
    heroFrameClass:
      'border-[#06B6D4]/75 bg-[#092033] shadow-[0_24px_56px_rgba(6,182,212,0.22)]',
    heroPillClass:
      'border-[#06B6D4]/45 bg-[#ECFEFF] text-[#0E7490] dark:bg-[#0D2B3D] dark:text-[#67E8F9]',
    patternStyle:
      'repeating-linear-gradient(-45deg, rgba(6,182,212,0.05) 0 1px, transparent 1px 20px)',
  },
  'vinyl-film': {
    tag: 'ARCHITECTURAL FILM & GRAPHICS',
    accentHex: '#8B5CF6',
    accentSoft: 'rgba(139, 92, 246, 0.2)',
    ringColor: 'rgba(139, 92, 246, 0.65)',
    cardSurfaceClass:
      'border-[#8B5CF6]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(139,92,246,0.12),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F8F5FF_60%,#EFE9FE_100%)] dark:border-[#A78BFA]/45 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(139,92,246,0.18),transparent_50%),linear-gradient(135deg,#181938_0%,#0E1025_100%)]',
    badgeSurfaceClass:
      'border-[#8B5CF6]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#F3EEFE_60%,#E1D5FD_100%)] dark:border-[#A78BFA]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#272452_0%,#1A193B_68%,#0E1024_100%)]',
    heroFrameClass:
      'border-[#8B5CF6]/70 bg-[#151633] shadow-[0_24px_56px_rgba(139,92,246,0.22)]',
    heroPillClass:
      'border-[#8B5CF6]/45 bg-[#F5F3FF] text-[#6D28D9] dark:bg-[#221D47] dark:text-[#C4B5FD]',
    patternStyle:
      'radial-gradient(rgba(139,92,246,0.085) 1.25px, transparent 1.25px)',
  },
  'carpet-chair-shampooing': {
    tag: 'DEEP EXTRACTION & SEATING RESTORATION',
    accentHex: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.2)',
    ringColor: 'rgba(13, 148, 136, 0.65)',
    cardSurfaceClass:
      'border-[#0D9488]/35 bg-[radial-gradient(circle_at_88%_15%,rgba(13,148,136,0.12),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F1FBF9_60%,#E4F6F3_100%)] dark:border-[#2DD4BF]/40 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(13,148,136,0.17),transparent_50%),linear-gradient(135deg,#0B242E_0%,#07171F_100%)]',
    badgeSurfaceClass:
      'border-[#0D9488]/55 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#E9F9F6_60%,#CCF1EB_100%)] dark:border-[#2DD4BF]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#113B42_0%,#0B282E_68%,#06181E_100%)]',
    heroFrameClass:
      'border-[#0D9488]/70 bg-[#082028] shadow-[0_24px_56px_rgba(13,148,136,0.22)]',
    heroPillClass:
      'border-[#0D9488]/45 bg-[#F0FDFA] text-[#0F766E] dark:bg-[#0B2D33] dark:text-[#5EEAD4]',
    patternStyle:
      'radial-gradient(rgba(13,148,136,0.085) 1.25px, transparent 1.25px)',
  },
  'tiles-marble-work': {
    tag: 'STONE CLADDING & DIAMOND POLISHING',
    accentHex: '#B8860B',
    accentSoft: 'rgba(184, 134, 11, 0.22)',
    ringColor: 'rgba(184, 134, 11, 0.68)',
    cardSurfaceClass:
      'border-[#B8860B]/40 bg-[radial-gradient(circle_at_88%_15%,rgba(212,175,55,0.14),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#FCFBF6_60%,#F4EFE1_100%)] dark:border-[#D4AF37]/45 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(212,175,55,0.16),transparent_50%),linear-gradient(135deg,#151F35_0%,#0C1423_100%)]',
    badgeSurfaceClass:
      'border-[#B8860B]/65 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#FAF5E8_60%,#EFE2C1_100%)] dark:border-[#F5E08E]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#243150_0%,#17223B_68%,#0C1426_100%)]',
    heroFrameClass:
      'border-[#D4AF37]/75 bg-[#121D33] shadow-[0_24px_56px_rgba(184,134,11,0.22)]',
    heroPillClass:
      'border-[#B8860B]/50 bg-[#FEFCE8] text-[#854D0E] dark:bg-[#1E2B45] dark:text-[#FDE047]',
    patternStyle:
      'linear-gradient(90deg, rgba(184,134,11,0.065) 1px, transparent 1px), linear-gradient(rgba(184,134,11,0.065) 1px, transparent 1px)',
  },
  'urinal-water-tap-sensor-amc': {
    tag: 'SMART WASHROOM SENSORS & MIRRORS',
    accentHex: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.22)',
    ringColor: 'rgba(2, 132, 199, 0.68)',
    cardSurfaceClass:
      'border-[#0284C7]/38 bg-[radial-gradient(circle_at_88%_15%,rgba(2,132,199,0.13),transparent_48%),linear-gradient(135deg,#FFFFFF_0%,#F2F9FE_60%,#E7F2FC_100%)] dark:border-[#38BDF8]/45 dark:bg-[radial-gradient(circle_at_88%_15%,rgba(2,132,199,0.18),transparent_50%),linear-gradient(135deg,#0B203A_0%,#071324_100%)]',
    badgeSurfaceClass:
      'border-[#0284C7]/60 bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#EAF6FE_60%,#CEE8FA_100%)] dark:border-[#38BDF8]/65 dark:bg-[radial-gradient(circle_at_30%_20%,#15375D_0%,#0E2642_68%,#071426_100%)]',
    heroFrameClass:
      'border-[#0284C7]/75 bg-[#091E36] shadow-[0_24px_56px_rgba(2,132,199,0.24)]',
    heroPillClass:
      'border-[#0284C7]/45 bg-[#F0F9FF] text-[#0369A1] dark:bg-[#0E2847] dark:text-[#7DD3FC]',
    patternStyle:
      'radial-gradient(rgba(2,132,199,0.085) 1.25px, transparent 1.25px)',
  },
};

export function getServiceTheme(serviceId: string): ServiceThemeConfig {
  return SERVICE_3D_THEMES[serviceId] ?? DEFAULT_SERVICE_THEME;
}

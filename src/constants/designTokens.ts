export interface ColorTokenSpec {
  name: string;
  hex: string;
  cssVar: string;
  role: string;
}

export const PRIMARY_COLORS: ColorTokenSpec[] = [
  { name: 'primary-50', hex: '#EFF6FF', cssVar: '--color-primary-50', role: 'Subtle tint background' },
  { name: 'primary-100', hex: '#DBEAFE', cssVar: '--color-primary-100', role: 'Soft highlight / badges' },
  { name: 'primary-200', hex: '#BFDBFE', cssVar: '--color-primary-200', role: 'Soft border / hover' },
  { name: 'primary-300', hex: '#93C5FD', cssVar: '--color-primary-300', role: 'Focus ring accent' },
  { name: 'primary-400', hex: '#60A5FA', cssVar: '--color-primary-400', role: 'Dark-mode interactive link' },
  { name: 'primary-500', hex: '#3B82F6', cssVar: '--color-primary-500', role: 'Interactive hover state' },
  { name: 'primary-600', hex: '#2563EB', cssVar: '--color-primary-600', role: 'Main brand action' },
  { name: 'primary-700', hex: '#1D4ED8', cssVar: '--color-primary-700', role: 'Primary hover / active' },
  { name: 'primary-800', hex: '#1E40AF', cssVar: '--color-primary-800', role: 'Deep brand accent' },
  { name: 'primary-900', hex: '#1b3c96ff', cssVar: '--color-primary-900', role: 'Darkest brand blue' },
];

export const CORE_BRAND_COLORS: ColorTokenSpec[] = [
  { name: 'navy-900', hex: '#0F172A', cssVar: '--color-navy-900', role: 'Headings, footer & dark sections' },
  {
    name: 'accent-500',
    hex: '#F59E0B',
    cssVar: '--color-accent-500',
    role: 'ONLY for star ratings and "Top Rated" badges',
  },
  { name: 'success', hex: '#16A34A', cssVar: '--color-success', role: 'Verified / positive states' },
  { name: 'error', hex: '#DC2626', cssVar: '--color-error', role: 'Validation & error alerts' },
];

export const NEUTRAL_COLORS: ColorTokenSpec[] = [
  { name: 'slate-50', hex: '#F8FAFC', cssVar: '--eg-slate-50', role: 'Page background (light)' },
  { name: 'slate-200', hex: '#E2E8F0', cssVar: '--eg-slate-200', role: 'Default borders & dividers' },
  { name: 'slate-500', hex: '#64748B', cssVar: '--eg-slate-500', role: 'Muted helper & caption text' },
  { name: 'slate-700', hex: '#334155', cssVar: '--eg-slate-700', role: 'Default body copy' },
];

export interface TypographySpec {
  token: string;
  className: string;
  font: 'Poppins' | 'Inter';
  weights: string;
  sizeLineHeight: string;
  mobileNote?: string;
}

export const TYPOGRAPHY_SCALE: TypographySpec[] = [
  {
    token: 'Display',
    className: 'text-display',
    font: 'Poppins',
    weights: '700',
    sizeLineHeight: '56px / 64px',
    mobileNote: '36px / 44px on mobile',
  },
  {
    token: 'H1',
    className: 'text-h1',
    font: 'Poppins',
    weights: '700',
    sizeLineHeight: '44px / 52px',
    mobileNote: '32px / 40px on mobile',
  },
  { token: 'H2', className: 'text-h2', font: 'Poppins', weights: '700', sizeLineHeight: '36px / 44px' },
  { token: 'H3', className: 'text-h3', font: 'Poppins', weights: '600', sizeLineHeight: '28px / 36px' },
  { token: 'H4', className: 'text-h4', font: 'Poppins', weights: '600', sizeLineHeight: '22px / 30px' },
  { token: 'Body', className: 'text-body', font: 'Inter', weights: '400 / 500', sizeLineHeight: '16px / 26px' },
  { token: 'Small', className: 'text-small', font: 'Inter', weights: '400 / 500', sizeLineHeight: '14px / 22px' },
  { token: 'Caption', className: 'text-caption', font: 'Inter', weights: '500', sizeLineHeight: '12px / 18px' },
];

export const SPACING_SCALE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128] as const;

export const RADIUS_SCALE = [
  { name: 'sm', value: '6px', cssVar: '--radius-sm' },
  { name: 'md', value: '10px', cssVar: '--radius-md' },
  { name: 'lg', value: '14px', cssVar: '--radius-lg' },
  { name: 'xl', value: '20px', cssVar: '--radius-xl' },
  { name: '2xl', value: '28px', cssVar: '--radius-2xl' },
  { name: 'full', value: '9999px', cssVar: '--radius-full' },
] as const;

export const SHADOW_TOKENS = [
  {
    name: 'card',
    value: '0 8px 24px rgba(37, 99, 235, 0.10)',
    cssVar: '--shadow-card',
  },
  {
    name: 'card-hover',
    value: '0 16px 40px rgba(37, 99, 235, 0.18)',
    cssVar: '--shadow-card-hover',
  },
] as const;

export const BREAKPOINTS = [
  { name: 'sm', minWidth: '640px' },
  { name: 'md', minWidth: '768px' },
  { name: 'lg', minWidth: '1024px' },
  { name: 'xl', minWidth: '1280px' },
  { name: '2xl', minWidth: '1536px' },
] as const;

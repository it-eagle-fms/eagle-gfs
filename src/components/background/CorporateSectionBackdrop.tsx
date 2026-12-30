export interface CorporateSectionBackdropProps {
  imageSrc: string;
  /** 'hero' = crisp directional hero veil; 'muted' = soft section wallpaper; 'navy' = dark executive blend */
  tone?: 'hero' | 'muted' | 'navy';
  /** CSS background-position value (defaults to 'center') */
  position?: string;
  /** Below-the-fold sections keep a subtle lazy background presentation */
  priority?: boolean;
  /** Test/audit hook identifying the page or section backdrop */
  dataPageBg?: string;
  className?: string;
}

const IMAGE_LAYER_STYLE_MAP: Record<NonNullable<CorporateSectionBackdropProps['tone']>, string> = {
  hero: 'opacity-[0.28] dark:opacity-[0.32] saturate-[0.9] contrast-[1.04]',
  muted: 'opacity-[0.18] dark:opacity-[0.22] saturate-[0.88] contrast-[1.03]',
  navy: 'opacity-[0.25] saturate-[0.9] contrast-[1.06]',
};

/**
 * Lightweight corporate photography backdrop using GPU-friendly CSS layers
 * and smooth gradient scrims without heavy per-scroll masks or transforms.
 */
export function CorporateSectionBackdrop({
  imageSrc,
  tone = 'hero',
  position = 'center',
  priority = false,
  dataPageBg,
  className = '',
}: CorporateSectionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      data-page-bg={dataPageBg}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none ${className}`}
    >
      <img
        src={imageSrc}
        alt=""
        width={1440}
        height={810}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'auto' : 'low'}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${IMAGE_LAYER_STYLE_MAP[tone]}`}
        style={{ objectPosition: position }}
      />

      {tone === 'hero' && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(96deg,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.74)_46%,rgba(255,255,255,0.56)_100%)] dark:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(96deg,rgba(11,22,40,0.88)_0%,rgba(13,22,39,0.76)_48%,rgba(13,22,39,0.62)_100%)] dark:block" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 86% 24%, rgba(212,175,55,0.14), transparent 52%)',
            }}
          />
        </>
      )}

      {tone === 'muted' && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(250,248,242,0.64)_52%,rgba(255,255,255,0.82)_100%)] dark:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(11,22,40,0.82)_0%,rgba(17,30,51,0.68)_52%,rgba(11,22,40,0.84)_100%)] dark:block" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 18% 82%, rgba(24,43,73,0.06), transparent 50%), radial-gradient(circle at 84% 20%, rgba(212,175,55,0.09), transparent 48%)',
            }}
          />
        </>
      )}

      {tone === 'navy' && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(7,15,28,0.88)_0%,rgba(24,43,73,0.76)_55%,rgba(11,22,40,0.9)_100%)]" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 82% 20%, rgba(212,175,55,0.16), transparent 48%)',
            }}
          />
        </>
      )}
    </div>
  );
}

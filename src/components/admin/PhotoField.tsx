import { type ChangeEvent, useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import { PHOTO_PRESETS } from '@/constants/serviceMedia';
import { compressImageFileToDataUrl } from '@/utils/imageUpload';

interface PhotoFieldProps {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextUrl: string) => void;
  hint?: string;
}

/**
 * Reusable Admin photo editor supporting image file upload (auto-compressed),
 * URL input, built-in preset selection, and one-click reset.
 */
export function PhotoField({
  label,
  value,
  defaultValue,
  onChange,
  hint,
}: PhotoFieldProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setError(null);
    setIsProcessing(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const matchedPreset = PHOTO_PRESETS.some((p) => p.src === value) ? value : '';

  return (
    <div className="space-y-2.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="block text-xs font-bold text-[var(--text-heading)]">
            {label}
          </span>
          {hint && (
            <span className="block text-[11px] text-[var(--text-muted)]">{hint}</span>
          )}
        </div>
        {defaultValue && value !== defaultValue && (
          <button
            type="button"
            onClick={() => onChange(defaultValue)}
            className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-[#D4AF37]/40 bg-[#182B49]">
          {value ? (
            <img
              src={value}
              alt={label}
              width={96}
              height={80}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[#D4AF37]/60 bg-[#FFF8E7] px-3 text-xs font-semibold text-[#8A6811] transition-colors hover:border-[#B8860B] dark:bg-[#182B49] dark:text-[#F5E08E]">
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isProcessing ? 'Processing...' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={isProcessing}
                onChange={handleFileChange}
              />
            </label>

            <select
              aria-label={`Choose preset photo for ${label}`}
              value={matchedPreset}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="h-8 min-w-0 flex-1 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-2 text-xs text-[var(--text-heading)] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="">Choose built-in photo…</option>
              {PHOTO_PRESETS.map((preset) => (
                <option key={`${preset.label}-${preset.src}`} value={preset.src}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            aria-label={`Image URL for ${label}`}
            value={value.startsWith('data:') ? '' : value}
            placeholder={
              value.startsWith('data:')
                ? 'Custom uploaded image (or paste URL to replace)'
                : 'Paste image URL (https://... or /path)'
            }
            onChange={(e) => onChange(e.target.value)}
            className="h-8 w-full rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-muted)] px-2.5 text-xs text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[11px] font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

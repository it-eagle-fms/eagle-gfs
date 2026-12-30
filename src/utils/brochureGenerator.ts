export const COMPANY_BROCHURE_URL = `${import.meta.env.BASE_URL}Eagle-Groups-India-Brochure.pdf`;

/**
 * Downloads the official 13-page Eagle Groups India corporate brochure PDF
 * from `/public/Eagle-Groups-India-Brochure.pdf`.
 */
export function downloadCompanyBrochure(): void {
  const anchor = document.createElement('a');
  anchor.href = COMPANY_BROCHURE_URL;
  anchor.download = 'Eagle-Groups-India-Brochure.pdf';
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

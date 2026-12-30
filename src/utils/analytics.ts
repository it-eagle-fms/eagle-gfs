declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
const GSC_VERIFICATION = (import.meta.env.VITE_GSC_VERIFICATION ?? '').trim();

let gaInitialized = false;

/**
 * Injects Google Search Console verification meta tag and Google Analytics 4
 * script ONLY when real environment credentials are configured (no fabricated IDs).
 */
export function initGoogleSeoIntegrations(): void {
  if (typeof document === 'undefined' || import.meta.env.VITEST) return;

  if (GSC_VERIFICATION && !document.head.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-site-verification';
    meta.content = GSC_VERIFICATION;
    document.head.appendChild(meta);
  }

  if (
    !GA_MEASUREMENT_ID ||
    !/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID) ||
    gaInitialized
  ) {
    return;
  }

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}

export function trackLeadConversion(eventLabel: string, category?: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag('event', 'generate_lead', {
    event_category: category || 'Contact',
    event_label: eventLabel,
  });
}

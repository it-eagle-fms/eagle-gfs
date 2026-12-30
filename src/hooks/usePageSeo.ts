import { useEffect } from 'react';
import { siteConfig } from '@/constants/siteConfig';
import { trackPageView } from '@/utils/analytics';

export interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function buildAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = siteConfig.website.replace(/\/$/, '');
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${normalized === '/' ? '/' : normalized}`;
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: buildAbsoluteUrl(opts.path),
    provider: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.website,
      telephone: siteConfig.phoneHref,
      email: siteConfig.email,
    },
    areaServed: 'Commercial & Industrial Facilities',
  };
}

export function buildProductCategoryJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  items: string[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: buildAbsoluteUrl(opts.path),
    about: {
      '@type': 'Service',
      name: `${opts.name} — Commercial Material Supply`,
      provider: {
        '@type': 'Organization',
        name: siteConfig.legalName,
        url: siteConfig.website,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: opts.name,
        itemListElement: opts.items.map((itemName) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: itemName,
          },
        })),
      },
    },
  };
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBlogPostingJsonLd(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  keywords: string[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.headline,
    description: opts.description,
    url: buildAbsoluteUrl(opts.path),
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    inLanguage: 'en',
    keywords: opts.keywords.join(', '),
    author: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.website,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      logo: {
        '@type': 'ImageObject',
        url: buildAbsoluteUrl('/eagle-logo.webp'),
      },
    },
  };
}

/**
 * Updates document title, meta description, Open Graph, Twitter Card tags,
 * canonical URL, robots directive, route JSON-LD schemas, and GA4 page view.
 */
export function usePageSeo({
  title,
  description,
  canonicalPath = '/',
  noIndex = false,
  ogType = 'website',
  ogImage = '/eagle-logo.webp',
  jsonLd,
}: PageSeoOptions) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`;
    document.title = fullTitle;

    const canonicalHref = buildAbsoluteUrl(canonicalPath);
    const resolvedOgImage = buildAbsoluteUrl(ogImage);

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:locale', 'en');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);
    upsertMeta(
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow',
    );

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    const scriptId = 'egfs-route-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (serializedJsonLd) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = serializedJsonLd;
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }

    if (!noIndex) {
      trackPageView(canonicalPath, fullTitle);
    }

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [title, description, canonicalPath, noIndex, ogType, ogImage, serializedJsonLd]);
}

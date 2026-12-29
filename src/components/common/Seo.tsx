import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  canonicalUrl?: string;
  path?: string;
  rawTitle?: boolean;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  articlePublishedTime?: string | null;
  articleModifiedTime?: string | null;
  articleTags?: string[];
  noIndex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  const matches = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));
  // Remove duplicates if any exist
  matches.slice(1).forEach((el) => el.remove());

  let tag = matches[0];
  if (!content) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMetaTags(selector: string) {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
}

export function Seo({
  title,
  description,
  canonicalPath,
  canonicalUrl,
  path,
  rawTitle = false,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  twitterTitle,
  twitterDescription,
  twitterImage,
  articlePublishedTime,
  articleModifiedTime,
  articleTags,
  noIndex = false,
  schema,
}: SeoProps) {
  useEffect(() => {
    const cleanTitle = title.trim();
    const fullTitle = rawTitle
      ? cleanTitle
      : cleanTitle.includes('Ujjain Puja')
        ? cleanTitle
        : `${cleanTitle} | Ujjain Puja`;
    document.title = fullTitle;

    const origin = window.location.origin;
    const resolvedCanonical =
      canonicalUrl && canonicalUrl.trim()
        ? canonicalUrl.trim()
        : `${origin}${canonicalPath ?? path ?? window.location.pathname}`;

    const resolvedOgTitle = (ogTitle ?? '').trim() || fullTitle;
    const resolvedOgDescription = (ogDescription ?? '').trim() || description;
    const resolvedOgUrl = (ogUrl ?? '').trim() || resolvedCanonical;
    const resolvedOgImage = (ogImage ?? '').trim();

    const resolvedTwitterTitle = (twitterTitle ?? '').trim() || resolvedOgTitle;
    const resolvedTwitterDescription = (twitterDescription ?? '').trim() || resolvedOgDescription;
    const resolvedTwitterImage = (twitterImage ?? '').trim() || resolvedOgImage;

    // Standard SEO
    setMetaTag('name', 'description', description);
    setMetaTag(
      'name',
      'keywords',
      keywords && keywords.length > 0 ? keywords.join(', ') : ''
    );
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : '');

    // Canonical link (deduplicate)
    const canonicalNodes = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));
    canonicalNodes.slice(1).forEach((el) => el.remove());
    let canonical = canonicalNodes[0];
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', resolvedCanonical);

    // Open Graph
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', resolvedOgUrl);
    setMetaTag('property', 'og:title', resolvedOgTitle);
    setMetaTag('property', 'og:description', resolvedOgDescription);
    setMetaTag('property', 'og:image', resolvedOgImage);

    // Twitter Cards
    setMetaTag('name', 'twitter:card', resolvedTwitterImage ? twitterCard : 'summary');
    setMetaTag('name', 'twitter:title', resolvedTwitterTitle);
    setMetaTag('name', 'twitter:description', resolvedTwitterDescription);
    setMetaTag('name', 'twitter:image', resolvedTwitterImage);

    // Article-specific meta tags (clean up old ones before inserting)
    removeMetaTags('meta[property="article:published_time"], meta[property="article:modified_time"], meta[property="article:tag"]');
    if (ogType === 'article') {
      if (articlePublishedTime) {
        setMetaTag('property', 'article:published_time', articlePublishedTime);
      }
      if (articleModifiedTime) {
        setMetaTag('property', 'article:modified_time', articleModifiedTime);
      }
      if (articleTags && articleTags.length > 0) {
        articleTags.forEach((t) => {
          const tag = document.createElement('meta');
          tag.setAttribute('property', 'article:tag');
          tag.setAttribute('content', t);
          document.head.appendChild(tag);
        });
      }
    }

    // Structured JSON-LD
    const scriptId = 'ujjain-puja-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (schema) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById(scriptId);
      if (node) node.remove();
      if (ogType === 'article') {
        removeMetaTags('meta[property="article:published_time"], meta[property="article:modified_time"], meta[property="article:tag"]');
      }
    };
  }, [
    title,
    description,
    canonicalPath,
    canonicalUrl,
    path,
    rawTitle,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    ogType,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    articlePublishedTime,
    articleModifiedTime,
    articleTags,
    noIndex,
    schema,
  ]);

  return null;
}

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Ujjain Puja',
  description:
    'Platform for exploring and booking authentic traditional Hindu pujas and Vedic rituals in Ujjain, Madhya Pradesh.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14 Mahakal Lok Marg',
    addressLocality: 'Ujjain',
    addressRegion: 'Madhya Pradesh',
    postalCode: '456006',
    addressCountry: 'IN',
  },
  areaServed: 'Ujjain, Madhya Pradesh, India',
};

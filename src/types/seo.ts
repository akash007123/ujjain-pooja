export type SeoSchemaType =
  | 'WebPage'
  | 'Service'
  | 'Article'
  | 'BlogPosting'
  | 'FAQPage'
  | 'CollectionPage'
  | 'AboutPage'
  | 'ContactPage';

export interface PageSeoOverride {
  path: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImageUrl: string;
  schemaType: SeoSchemaType;
  noIndex: boolean;
  noFollow: boolean;
}

export interface EntitySeoFields {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  secondaryKeywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImageUrl?: string;
  schemaType?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface SeoSettings {
  id?: string;
  siteName: string;
  siteUrl: string;
  defaultTitleSuffix: string;
  defaultDescription: string;
  defaultOgImage: string;
  twitterHandle: string;
  locale: string;
  contactPhone: string;
  contactEmail: string;
  verifiedStreetAddress: string;
  verifiedPostalCode: string;
  serviceAreas: string[];
  robotsTxtExtra?: string;
  llmsTxtIntro?: string;
  pageOverrides: PageSeoOverride[];
  updatedAt?: string;
}

export interface SeoAuditIssue {
  severity: 'error' | 'warning' | 'info';
  code: string;
  entityType: 'PAGE' | 'PUJA' | 'BLOG' | 'GLOBAL';
  path: string;
  message: string;
}

export interface SeoAuditReport {
  checkedAt: string;
  summary: {
    staticRoutesCount: number;
    activePujasCount: number;
    publishedBlogsCount: number;
    draftOrUnpublishedBlogsCount: number;
    errorCount: number;
    warningCount: number;
    infoCount: number;
    externalMetricsNote: string;
  };
  discovery: {
    baseUrl: string;
    sitemapUrl: string;
    robotsUrl: string;
    llmsUrl: string;
    rssUrl: string;
    redirectsCount: number;
  };
  issues: SeoAuditIssue[];
}

export interface SlugRedirectRecord {
  id: string;
  entityType: 'PUJA' | 'BLOG' | 'PAGE';
  oldSlug: string;
  newSlug: string;
  targetPath: string;
  statusCode: 301 | 302;
  createdAt?: string;
  updatedAt?: string;
}

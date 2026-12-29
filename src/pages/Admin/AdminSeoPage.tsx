import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRightLeft,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  Globe,
  Loader2,
  RefreshCw,
  Save,
  SearchCheck,
  Trash2,
} from 'lucide-react';
import { Seo } from '../../components/common/Seo';
import { useAppContext } from '../../context/AppContext';
import { useSeoConfig } from '../../context/SeoConfigContext';
import { seoApi } from '../../services/seoApi';
import {
  DEFAULT_STATIC_PAGE_OVERRIDES,
  SEO_KEYWORD_MAP,
  evaluateMetaLength,
} from '../../utils/seoRules';
import type {
  PageSeoOverride,
  SeoAuditReport,
  SeoSchemaType,
  SeoSettings,
  SlugRedirectRecord,
} from '../../types/seo';

type SeoTab = 'audit' | 'global' | 'pages' | 'keywords' | 'redirects' | 'checklist';

const SCHEMA_TYPE_OPTIONS: SeoSchemaType[] = [
  'WebPage',
  'Service',
  'CollectionPage',
  'FAQPage',
  'AboutPage',
  'ContactPage',
  'Article',
  'BlogPosting',
];

function createEmptyOverride(path: string, label: string, schemaType: SeoSchemaType): PageSeoOverride {
  return {
    path,
    label,
    metaTitle: '',
    metaDescription: '',
    focusKeyword: '',
    secondaryKeywords: [],
    canonicalUrl: '',
    ogTitle: '',
    ogDescription: '',
    ogImageUrl: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImageUrl: '',
    schemaType,
    noIndex: false,
    noFollow: false,
  };
}

export function AdminSeoPage() {
  const { showToast } = useAppContext();
  const { refreshSettings } = useSeoConfig();
  const backendEnabled = seoApi.isEnabled();

  const [tab, setTab] = useState<SeoTab>('audit');
  const [loading, setLoading] = useState<boolean>(backendEnabled);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [settings, setSettings] = useState<SeoSettings>({
    siteName: 'Ujjain Puja',
    siteUrl: 'https://ujjainpuja.com',
    defaultTitleSuffix: 'Ujjain Puja',
    defaultDescription:
      'Explore traditional Vedic pujas, Janam Kundli making, local sightseeing taxi requests, and long-distance cab booking in Ujjain, Madhya Pradesh.',
    defaultOgImage: '',
    twitterHandle: '',
    locale: 'en_IN',
    contactPhone: '',
    contactEmail: '',
    verifiedStreetAddress: '',
    verifiedPostalCode: '',
    serviceAreas: ['Ujjain', 'Indore', 'Nalkheda', 'Omkareshwar'],
    robotsTxtExtra: '',
    llmsTxtIntro: '',
    pageOverrides: DEFAULT_STATIC_PAGE_OVERRIDES.map((p) =>
      createEmptyOverride(p.path, p.label, p.schemaType)
    ),
  });
  const [serviceAreasText, setServiceAreasText] = useState('Ujjain, Indore, Nalkheda, Omkareshwar');
  const [selectedOverridePath, setSelectedOverridePath] = useState<string>('/');

  const [audit, setAudit] = useState<SeoAuditReport | null>(null);
  const [redirects, setRedirects] = useState<SlugRedirectRecord[]>([]);
  const [newRedirect, setNewRedirect] = useState<{
    entityType: 'PUJA' | 'BLOG' | 'PAGE';
    oldSlug: string;
    newSlug: string;
    targetPath: string;
  }>({
    entityType: 'PUJA',
    oldSlug: '',
    newSlug: '',
    targetPath: '/pujas/',
  });

  const mergePageOverrides = (incoming: PageSeoOverride[] = []): PageSeoOverride[] => {
    const map = new Map(incoming.map((item) => [item.path, item]));
    const base = DEFAULT_STATIC_PAGE_OVERRIDES.map((def) => {
      const existing = map.get(def.path);
      return existing
        ? { ...createEmptyOverride(def.path, def.label, def.schemaType), ...existing }
        : createEmptyOverride(def.path, def.label, def.schemaType);
    });
    const extras = incoming.filter(
      (item) => !DEFAULT_STATIC_PAGE_OVERRIDES.some((def) => def.path === item.path)
    );
    return [...base, ...extras];
  };

  const loadAll = useCallback(async () => {
    if (!backendEnabled) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, auditRes, redirectsRes] = await Promise.all([
        seoApi.getAdminSettings(),
        seoApi.getAdminAudit(),
        seoApi.listAdminRedirects(),
      ]);
      if (settingsRes.data) {
        const mergedOverrides = mergePageOverrides(settingsRes.data.pageOverrides);
        setSettings({
          ...settingsRes.data,
          pageOverrides: mergedOverrides,
        });
        setServiceAreasText((settingsRes.data.serviceAreas ?? []).join(', '));
      }
      setAudit(auditRes.data ?? null);
      setRedirects(redirectsRes.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load SEO settings.');
    } finally {
      setLoading(false);
    }
  }, [backendEnabled]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleSaveSettings = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!backendEnabled) return;
    setSaving(true);
    setError(null);
    try {
      const payload: Partial<SeoSettings> = {
        ...settings,
        serviceAreas: serviceAreasText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await seoApi.updateAdminSettings(payload);
      if (res.data) {
        setSettings({
          ...res.data,
          pageOverrides: mergePageOverrides(res.data.pageOverrides),
        });
      }
      await refreshSettings();
      const refreshedAudit = await seoApi.getAdminAudit();
      setAudit(refreshedAudit.data ?? null);
      showToast({
        type: 'success',
        title: 'SEO Settings Saved',
        description: 'Global defaults, page overrides, and discovery feeds are updated.',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save SEO settings.');
    } finally {
      setSaving(false);
    }
  };

  const activeOverride =
    settings.pageOverrides.find((o) => o.path === selectedOverridePath) ??
    settings.pageOverrides[0];

  const updateActiveOverride = (patch: Partial<PageSeoOverride>) => {
    if (!activeOverride) return;
    setSettings((prev) => ({
      ...prev,
      pageOverrides: prev.pageOverrides.map((ov) =>
        ov.path === activeOverride.path ? { ...ov, ...patch } : ov
      ),
    }));
  };

  const handleCreateRedirect = async (e: FormEvent) => {
    e.preventDefault();
    if (!backendEnabled) return;
    try {
      await seoApi.createAdminRedirect({
        entityType: newRedirect.entityType,
        oldSlug: newRedirect.oldSlug.trim().toLowerCase(),
        newSlug: newRedirect.newSlug.trim().toLowerCase(),
        targetPath: newRedirect.targetPath.trim(),
        statusCode: 301,
      });
      setNewRedirect({ entityType: 'PUJA', oldSlug: '', newSlug: '', targetPath: '/pujas/' });
      const res = await seoApi.listAdminRedirects();
      setRedirects(res.data ?? []);
      showToast({ type: 'success', title: 'Redirect Saved', description: 'Permanent 301 redirect rule added.' });
    } catch (err) {
      showToast({
        type: 'error',
        title: 'Failed to Add Redirect',
        description: err instanceof Error ? err.message : 'Check slug and target path formatting.',
      });
    }
  };

  const handleDeleteRedirect = async (id: string) => {
    try {
      await seoApi.deleteAdminRedirect(id);
      setRedirects((prev) => prev.filter((r) => r.id !== id));
      showToast({ type: 'info', title: 'Redirect Removed' });
    } catch (err) {
      showToast({
        type: 'error',
        title: 'Delete Failed',
        description: err instanceof Error ? err.message : 'Could not delete redirect.',
      });
    }
  };

  const titleState = evaluateMetaLength(activeOverride?.metaTitle ?? '', 30, 65);
  const descState = evaluateMetaLength(activeOverride?.metaDescription ?? '', 70, 160);

  return (
    <>
      <Seo
        title="SEO & AI Discovery Management | Admin | Ujjain Puja"
        description="Manage global SEO defaults, page metadata overrides, sitemap/robots/llms.txt discovery, slug redirects, and internal SEO health checks."
        canonicalPath="/admin/seo"
        noIndex
      />

      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251D]">
              SEO &amp; AI Discovery Management
            </h1>
            <p className="text-sm text-[#665045] mt-1">
              Real internal metadata health checks, global defaults, per-page overrides, keyword mapping, and slug redirects.
            </p>
          </div>
          {backendEnabled && (
            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5DDD0] bg-white hover:bg-[#FAF7F2] text-xs font-semibold text-[#35251D] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Re-run Health Audit
            </button>
          )}
        </div>

        {!backendEnabled && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Backend database connection is not active in this preview. Static fallback files (
            <code>/robots.txt</code>, <code>/sitemap.xml</code>, <code>/llms.txt</code>) are active. Connect the Node.js + MongoDB backend to save dynamic SEO overrides, redirects, and live audits.
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5DDD0] pb-3">
          {(
            [
              { id: 'audit', label: 'Health Audit', icon: SearchCheck },
              { id: 'global', label: 'Global Defaults', icon: Globe },
              { id: 'pages', label: 'Page Overrides', icon: FileSearch },
              { id: 'keywords', label: 'Keyword Map', icon: CheckCircle2 },
              { id: 'redirects', label: 'Slug Redirects', icon: ArrowRightLeft },
              { id: 'checklist', label: 'External Setup', icon: ExternalLink },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#701F27] text-white'
                  : 'bg-white border border-[#E5DDD0] text-[#35251D] hover:border-[#E87516]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#665045]">
            <Loader2 className="w-5 h-5 animate-spin text-[#E87516]" />
            Loading SEO configuration and audit checks...
          </div>
        ) : (
          <>
            {/* Tab 1: Health Audit */}
            {tab === 'audit' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                    <p className="text-xs text-[#665045]">Static Indexable Routes</p>
                    <p className="font-display text-2xl font-bold text-[#35251D] tabular-nums mt-1">
                      {audit?.summary.staticRoutesCount ?? DEFAULT_STATIC_PAGE_OVERRIDES.length}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                    <p className="text-xs text-[#665045]">Active Pujas Audited</p>
                    <p className="font-display text-2xl font-bold text-[#35251D] tabular-nums mt-1">
                      {audit?.summary.activePujasCount ?? '—'}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                    <p className="text-xs text-[#665045]">Published Blogs</p>
                    <p className="font-display text-2xl font-bold text-[#35251D] tabular-nums mt-1">
                      {audit?.summary.publishedBlogsCount ?? '—'}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                    <p className="text-xs text-[#665045]">Errors / Warnings</p>
                    <p className="font-display text-2xl font-bold text-[#701F27] tabular-nums mt-1">
                      {audit ? `${audit.summary.errorCount} / ${audit.summary.warningCount}` : '—'}
                    </p>
                  </div>
                </div>

                {/* Discovery Files */}
                <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[#35251D]">
                    Discovery Files &amp; Feeds
                  </h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    {[
                      { label: 'robots.txt', href: '/robots.txt', desc: 'Crawler access rules' },
                      { label: 'sitemap.xml', href: '/sitemap.xml', desc: 'Indexable URL directory' },
                      { label: 'llms.txt', href: '/llms.txt', desc: 'AI discovery summary' },
                      { label: 'rss.xml', href: '/rss.xml', desc: 'Published blog RSS feed' },
                    ].map((file) => (
                      <a
                        key={file.label}
                        href={file.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-[#E5DDD0] p-3.5 hover:border-[#E87516] bg-[#FAF7F2] transition-colors flex flex-col gap-1"
                      >
                        <span className="font-mono font-semibold text-[#701F27] inline-flex items-center gap-1.5">
                          {file.label} <ExternalLink className="w-3 h-3" />
                        </span>
                        <span className="text-[#665045]">{file.desc}</span>
                      </a>
                    ))}
                  </div>
                  <p className="text-xs text-[#665045] pt-2">
                    External analytics status: <strong>Not connected</strong>. Search Console impressions, clicks, indexing status, and Core Web Vitals require external verification and are never simulated here.
                  </p>
                </div>

                {/* Audit Issues List */}
                <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[#35251D]">
                    Detected Internal SEO Findings
                  </h2>
                  {!audit ? (
                    <p className="text-sm text-[#665045]">
                      Connect the MongoDB backend to run live database checks across Pujas, Blogs, and page overrides.
                    </p>
                  ) : audit.issues.length === 0 ? (
                    <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-4 inline-flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      No metadata errors, duplicates, or missing alt texts detected across indexed items.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#EFE6D8] border border-[#E5DDD0] rounded-xl overflow-hidden">
                      {audit.issues.map((issue, idx) => (
                        <div key={`${issue.code}-${idx}`} className="p-3.5 flex flex-wrap items-start justify-between gap-3 text-xs">
                          <div className="space-y-0.5">
                            <span className="font-semibold text-[#35251D]">{issue.message}</span>
                            <p className="font-mono text-[11px] text-[#665045]">{issue.path}</p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded font-semibold uppercase text-[10px] ${
                              issue.severity === 'error'
                                ? 'bg-rose-100 text-rose-800'
                                : issue.severity === 'warning'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {issue.severity}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: Global Defaults */}
            {tab === 'global' && (
              <form onSubmit={handleSaveSettings} className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#35251D]">
                  Global SEO, Social &amp; Local Identity Defaults
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="seo-site-name" className="block text-xs font-medium text-[#35251D] mb-1">
                      Site / Brand Name
                    </label>
                    <input
                      id="seo-site-name"
                      value={settings.siteName}
                      onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-site-url" className="block text-xs font-medium text-[#35251D] mb-1">
                      Canonical Site URL (HTTPS)
                    </label>
                    <input
                      id="seo-site-url"
                      value={settings.siteUrl}
                      onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
                      placeholder="https://ujjainpuja.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-title-suffix" className="block text-xs font-medium text-[#35251D] mb-1">
                      Default Title Suffix
                    </label>
                    <input
                      id="seo-title-suffix"
                      value={settings.defaultTitleSuffix}
                      onChange={(e) => setSettings({ ...settings, defaultTitleSuffix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-default-og" className="block text-xs font-medium text-[#35251D] mb-1">
                      Default Social Share (OG) Image URL
                    </label>
                    <input
                      id="seo-default-og"
                      value={settings.defaultOgImage}
                      onChange={(e) => setSettings({ ...settings, defaultOgImage: e.target.value })}
                      placeholder="https://ujjainpuja.com/assets/og-cover.jpg"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="seo-default-desc" className="block text-xs font-medium text-[#35251D] mb-1">
                    Default Meta Description
                  </label>
                  <textarea
                    id="seo-default-desc"
                    rows={2}
                    maxLength={320}
                    value={settings.defaultDescription}
                    onChange={(e) => setSettings({ ...settings, defaultDescription: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                  />
                </div>

                <div className="pt-3 border-t border-[#EFE6D8] grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="seo-phone" className="block text-xs font-medium text-[#35251D] mb-1">
                      Verified Public Phone (optional)
                    </label>
                    <input
                      id="seo-phone"
                      value={settings.contactPhone}
                      onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-email" className="block text-xs font-medium text-[#35251D] mb-1">
                      Verified Public Email (optional)
                    </label>
                    <input
                      id="seo-email"
                      value={settings.contactEmail}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-addr" className="block text-xs font-medium text-[#35251D] mb-1">
                      Verified Street Address (leave blank if placeholder)
                    </label>
                    <input
                      id="seo-addr"
                      value={settings.verifiedStreetAddress}
                      onChange={(e) => setSettings({ ...settings, verifiedStreetAddress: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="seo-areas" className="block text-xs font-medium text-[#35251D] mb-1">
                      Service Areas (comma-separated)
                    </label>
                    <input
                      id="seo-areas"
                      value={serviceAreasText}
                      onChange={(e) => setServiceAreasText(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="seo-llms" className="block text-xs font-medium text-[#35251D] mb-1">
                    llms.txt Summary Introduction
                  </label>
                  <textarea
                    id="seo-llms"
                    rows={2}
                    maxLength={1000}
                    value={settings.llmsTxtIntro ?? ''}
                    onChange={(e) => setSettings({ ...settings, llmsTxtIntro: e.target.value })}
                    placeholder="Concise factual summary served in /llms.txt for AI discovery crawlers..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="seo-robots-extra" className="block text-xs font-medium text-[#35251D] mb-1">
                    Extra robots.txt Directives (optional)
                  </label>
                  <textarea
                    id="seo-robots-extra"
                    rows={2}
                    value={settings.robotsTxtExtra ?? ''}
                    onChange={(e) => setSettings({ ...settings, robotsTxtExtra: e.target.value })}
                    placeholder="e.g., Disallow: /private-preview/"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving || !backendEnabled}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#701F27] hover:bg-[#54151B] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Global SEO Settings
                </button>
              </form>
            )}

            {/* Tab 3: Page Overrides */}
            {tab === 'pages' && activeOverride && (
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-4 bg-white border border-[#E5DDD0] rounded-2xl p-3 space-y-1">
                  {settings.pageOverrides.map((ov) => (
                    <button
                      key={ov.path}
                      type="button"
                      onClick={() => setSelectedOverridePath(ov.path)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        ov.path === activeOverride.path
                          ? 'bg-[#701F27] text-white font-semibold'
                          : 'text-[#35251D] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <p>{ov.label || ov.path}</p>
                      <p className={`font-mono text-[10px] ${ov.path === activeOverride.path ? 'text-white/80' : 'text-[#665045]'}`}>
                        {ov.path}
                      </p>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSaveSettings} className="lg:col-span-8 bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#35251D]">
                      {activeOverride.label || activeOverride.path}
                    </h2>
                    <p className="text-xs font-mono text-[#665045]">{activeOverride.path}</p>
                  </div>

                  <div>
                    <label htmlFor="ov-title" className="block text-xs font-medium text-[#35251D] mb-1">
                      Meta Title ({activeOverride.metaTitle.length}/65 · {titleState})
                    </label>
                    <input
                      id="ov-title"
                      value={activeOverride.metaTitle}
                      onChange={(e) => updateActiveOverride({ metaTitle: e.target.value })}
                      placeholder="Leave blank to use default page title"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="ov-desc" className="block text-xs font-medium text-[#35251D] mb-1">
                      Meta Description ({activeOverride.metaDescription.length}/160 · {descState})
                    </label>
                    <textarea
                      id="ov-desc"
                      rows={3}
                      value={activeOverride.metaDescription}
                      onChange={(e) => updateActiveOverride({ metaDescription: e.target.value })}
                      placeholder="Leave blank to use default page description"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ov-focus" className="block text-xs font-medium text-[#35251D] mb-1">
                        Primary Focus Keyword
                      </label>
                      <input
                        id="ov-focus"
                        value={activeOverride.focusKeyword}
                        onChange={(e) => updateActiveOverride({ focusKeyword: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="ov-schema" className="block text-xs font-medium text-[#35251D] mb-1">
                        Schema Type
                      </label>
                      <select
                        id="ov-schema"
                        value={activeOverride.schemaType}
                        onChange={(e) => updateActiveOverride({ schemaType: e.target.value as SeoSchemaType })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                      >
                        {SCHEMA_TYPE_OPTIONS.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ov-canonical" className="block text-xs font-medium text-[#35251D] mb-1">
                        Canonical URL Override
                      </label>
                      <input
                        id="ov-canonical"
                        value={activeOverride.canonicalUrl}
                        onChange={(e) => updateActiveOverride({ canonicalUrl: e.target.value })}
                        placeholder={`${settings.siteUrl || 'https://ujjainpuja.com'}${activeOverride.path}`}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="ov-og-img" className="block text-xs font-medium text-[#35251D] mb-1">
                        OG / Social Image URL
                      </label>
                      <input
                        id="ov-og-img"
                        value={activeOverride.ogImageUrl}
                        onChange={(e) => updateActiveOverride({ ogImageUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-2 text-xs text-[#35251D]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeOverride.noIndex}
                        onChange={(e) => updateActiveOverride({ noIndex: e.target.checked })}
                        className="w-4 h-4 accent-[#701F27]"
                      />
                      noindex (exclude from search &amp; sitemap)
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeOverride.noFollow}
                        onChange={(e) => updateActiveOverride({ noFollow: e.target.checked })}
                        className="w-4 h-4 accent-[#701F27]"
                      />
                      nofollow
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={saving || !backendEnabled}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#701F27] hover:bg-[#54151B] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save Page Overrides
                  </button>
                </form>
              </div>
            )}

            {/* Tab 4: Keyword Map */}
            {tab === 'keywords' && (
              <div className="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-[#EFE6D8]">
                  <h2 className="font-display text-lg font-semibold text-[#35251D]">
                    Keyword-to-Page Strategy (Zero Cannibalization)
                  </h2>
                  <p className="text-xs text-[#665045] mt-1">
                    Each public route targets a unique primary keyword and search intent. Search volumes and ranking predictions are intentionally omitted because no live keyword tool API is connected.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF7F2] text-[#665045] uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-4 py-3">Page</th>
                        <th className="px-4 py-3">Route</th>
                        <th className="px-4 py-3">Intent</th>
                        <th className="px-4 py-3">Primary Keyword</th>
                        <th className="px-4 py-3">Supporting Keywords</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE6D8]">
                      {SEO_KEYWORD_MAP.map((row) => (
                        <tr key={row.path} className="hover:bg-[#FAF7F2]/60">
                          <td className="px-4 py-3 font-semibold text-[#35251D]">{row.pageName}</td>
                          <td className="px-4 py-3 font-mono text-[#701F27]">{row.path}</td>
                          <td className="px-4 py-3 text-[#665045]">{row.intent}</td>
                          <td className="px-4 py-3 text-[#35251D]">{row.primaryKeyword}</td>
                          <td className="px-4 py-3 text-[#665045]">{row.secondaryKeywords.join(', ')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 5: Redirects */}
            {tab === 'redirects' && (
              <div className="space-y-5">
                <form onSubmit={handleCreateRedirect} className="bg-white border border-[#E5DDD0] rounded-2xl p-5 grid sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-2">
                    <label htmlFor="rd-type" className="block text-[11px] font-medium text-[#35251D] mb-1">Type</label>
                    <select
                      id="rd-type"
                      value={newRedirect.entityType}
                      onChange={(e) => setNewRedirect({ ...newRedirect, entityType: e.target.value as 'PUJA' | 'BLOG' | 'PAGE' })}
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs"
                    >
                      <option value="PUJA">PUJA</option>
                      <option value="BLOG">BLOG</option>
                      <option value="PAGE">PAGE</option>
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="rd-old" className="block text-[11px] font-medium text-[#35251D] mb-1">Old Slug</label>
                    <input
                      id="rd-old"
                      required
                      value={newRedirect.oldSlug}
                      onChange={(e) => setNewRedirect({ ...newRedirect, oldSlug: e.target.value })}
                      placeholder="old-puja-slug"
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="rd-new" className="block text-[11px] font-medium text-[#35251D] mb-1">New Slug</label>
                    <input
                      id="rd-new"
                      required
                      value={newRedirect.newSlug}
                      onChange={(e) => setNewRedirect({ ...newRedirect, newSlug: e.target.value })}
                      placeholder="new-puja-slug"
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="rd-target" className="block text-[11px] font-medium text-[#35251D] mb-1">Target Path</label>
                    <input
                      id="rd-target"
                      required
                      value={newRedirect.targetPath}
                      onChange={(e) => setNewRedirect({ ...newRedirect, targetPath: e.target.value })}
                      placeholder="/pujas/new-puja-slug"
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <button
                      type="submit"
                      disabled={!backendEnabled}
                      className="w-full px-3 py-2 rounded-lg bg-[#E87516] hover:bg-[#C8600D] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </form>

                <div className="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden">
                  {redirects.length === 0 ? (
                    <p className="p-6 text-sm text-[#665045]">
                      No slug redirect rules recorded yet. Redirects are created automatically whenever a Puja or Blog slug is renamed.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#EFE6D8]">
                      {redirects.map((r) => (
                        <div key={r.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div>
                            <span className="font-semibold text-[#701F27] mr-2">{r.entityType}</span>
                            <span className="font-mono text-[#35251D]">{r.oldSlug}</span>
                            <span className="mx-2 text-[#665045]">→</span>
                            <span className="font-mono text-[#35251D]">{r.targetPath}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleDeleteRedirect(r.id)}
                            className="inline-flex items-center gap-1 text-rose-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab 6: External Setup Checklist */}
            {tab === 'checklist' && (
              <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#35251D]">
                  External Search &amp; Analytics Setup Checklist
                </h2>
                <p className="text-sm text-[#665045]">
                  These steps require your own verified domain ownership and Google/Bing accounts after production deployment.
                </p>
                <ol className="space-y-3 text-sm text-[#35251D] list-decimal list-inside">
                  <li>Set <code>SITE_URL</code> (backend) and <code>VITE_SITE_URL</code> (frontend) to your live HTTPS domain.</li>
                  <li>Verify domain ownership in <strong>Google Search Console</strong> (DNS TXT record recommended) and submit <code>/sitemap.xml</code>.</li>
                  <li>Verify ownership in <strong>Bing Webmaster Tools</strong> (or import from GSC) and submit <code>/sitemap.xml</code>.</li>
                  <li>Create a <strong>Google Business Profile</strong> only with your verified business address, phone number, and hours.</li>
                  <li>Connect <strong>Google Analytics 4</strong> only after updating your Privacy Policy if you enable tracking cookies.</li>
                  <li>Test key public URLs (<code>/</code>, <code>/pujas</code>, <code>/kundli-making</code>, <code>/taxi-booking</code>, <code>/cab-booking</code>) in the Google Rich Results Test.</li>
                </ol>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

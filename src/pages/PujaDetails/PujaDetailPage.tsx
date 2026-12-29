import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { Seo } from '../../components/common/Seo';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SafeImage } from '../../components/common/SafeImage';
import { Accordion } from '../../components/common/Accordion';
import { PujaCard } from '../../components/puja/PujaCard';
import { ALL_PUJAS, getPujaBySlug } from '../../data/pujas';
import { getCategoryBySlug } from '../../data/categories';
import { getRelatedPujas } from '../../utils/catalog';
import { buildWhatsAppLink, formatINR } from '../../utils/format';
import { useDataStore } from '../../context/DataStoreContext';
import { getAvailableModes, getEffectiveModeConfig } from '../../utils/pujaMode';
import { PujaModeBadge } from '../../components/puja/PujaModeBadge';

export function PujaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pujas: livePujas, categories: liveCategories } = useDataStore();
  const catalog = livePujas.length > 0 ? livePujas : ALL_PUJAS;
  const puja = slug
    ? catalog.find((p) => p.slug === slug) ?? getPujaBySlug(slug)
    : undefined;

  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    puja?.packages.find((p) => p.recommended)?.id ?? puja?.packages[0]?.id ?? 'essential'
  );

  useEffect(() => {
    if (puja) {
      setSelectedPkgId(puja.packages.find((p) => p.recommended)?.id ?? puja.packages[0]?.id ?? 'essential');
    }
  }, [puja]);

  // Sync package choice if route changes
  const activePackage = useMemo(() => {
    if (!puja) return undefined;
    return (
      puja.packages.find((p) => p.id === selectedPkgId) ??
      puja.packages.find((p) => p.recommended) ??
      puja.packages[0]
    );
  }, [puja, selectedPkgId]);

  if (!puja || !activePackage) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#35251D]">Puja Not Found</h1>
        <p className="text-sm text-[#665045] mt-3">
          We could not find the requested ritual page. Browse all 18 documented pujas in Ujjain.
        </p>
        <Link
          to="/pujas"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-lg bg-[#E87516] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse All Pujas
        </Link>
      </div>
    );
  }

  const category =
    liveCategories.find((c) => (c.id ?? `cat-${c.slug}`) === puja.categoryId || c.slug === puja.category) ??
    getCategoryBySlug(puja.category);
  const related = getRelatedPujas(catalog, puja, 3);
  const availableModes = getAvailableModes(puja);
  const modeCfg = getEffectiveModeConfig(puja);
  const whatsappUrl = buildWhatsAppLink(
    `Namaste, I would like to enquire about ${puja.name} (${activePackage.name} package) in Ujjain.`
  );

  const serviceSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: puja.name,
      description: puja.seo?.metaDescription || puja.shortDescription,
      areaServed: 'Ujjain, Madhya Pradesh, India',
      provider: { '@type': 'Organization', name: 'Ujjain Puja' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: activePackage.price,
      },
    },
    ...(puja.faqs.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: puja.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]
      : []),
  ];

  const seoKeywords = [
    ...(puja.seo?.focusKeyword ? [puja.seo.focusKeyword] : []),
    ...(puja.seo?.secondaryKeywords ?? []),
  ];

  return (
    <>
      <Seo
        title={puja.seo?.metaTitle || `${puja.name} in Ujjain – Vidhi, Samagri & Booking`}
        rawTitle={Boolean(puja.seo?.metaTitle?.trim())}
        description={puja.seo?.metaDescription || puja.shortDescription}
        canonicalPath={`/pujas/${puja.slug}`}
        canonicalUrl={puja.seo?.canonicalUrl}
        ogImage={puja.seo?.ogImageUrl || puja.image}
        keywords={seoKeywords.length > 0 ? seoKeywords : undefined}
        noIndex={Boolean(puja.seo?.noIndex)}
        noFollow={Boolean(puja.seo?.noFollow)}
        schema={serviceSchema}
      />

      {/* 1 & 2. Hero Section */}
      <section className="relative bg-gradient-to-br from-[#54151B] via-[#701F27] to-[#35251D] text-white overflow-hidden border-b border-[#D4A64A]/35">
        <div aria-hidden="true" className="absolute inset-0 temple-lattice opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', to: '/' },
              { label: 'All Pujas', to: '/pujas' },
              ...(category
                ? [{ label: category.name, to: `/puja-categories/${category.slug}` }]
                : []),
              { label: puja.name },
            ]}
          />

          <div className="mt-5 max-w-3xl">
            <p className="font-devanagari text-sm text-[#F3E4BE] mb-1.5">{puja.sanskritName}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {puja.name}
            </h1>
            <p className="text-base sm:text-lg text-[#FFF9F0]/90 leading-relaxed mt-4">
              {puja.intro}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-xs sm:text-sm text-[#F3E4BE]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#E87516]" aria-hidden="true" />
                {puja.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E87516]" aria-hidden="true" />
                {puja.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 pb-28 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Detailed Editorial Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* 3. Feature Image */}
            <div className="rounded-2xl overflow-hidden border border-[#E8D9C3] aspect-[16/10] bg-[#FBF2E4]">
              <SafeImage
                src={puja.image}
                alt={puja.imageAlt}
                loading="eager"
                fetchPriority="high"
                width={960}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 4. About This Puja */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#35251D]">
                About {puja.name}
              </h2>
              <div className="w-14 h-[1.5px] bg-[#D4A64A] my-4" aria-hidden="true" />
              <div className="space-y-4 text-[15.5px] leading-relaxed text-[#35251D]/90">
                {puja.about.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* 5. Religious Significance */}
            <div className="bg-[#FBF2E4] border border-[#E8D9C3] rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#701F27]">
                Religious & Traditional Significance
              </h2>
              <p className="text-[15px] leading-relaxed text-[#35251D]/90 mt-3">
                {puja.significance}
              </p>
            </div>

            {/* 6, 7 & 8. Why, Who, Traditional Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#35251D] mb-4">
                  Why Is This Puja Performed?
                </h2>
                <ul className="space-y-2.5 text-sm text-[#665045] leading-relaxed">
                  {puja.whyPerformed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#E87516] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#35251D] mb-4">
                  Who Should Consider This Puja?
                </h2>
                <ul className="space-y-2.5 text-sm text-[#665045] leading-relaxed">
                  {puja.whoShouldConsider.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#701F27] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#35251D] mb-3">
                Benefits According to Religious Traditions
              </h2>
              <p className="text-xs text-[#665045] mb-4">
                Note: Hindu rituals are sincere devotional observances; no specific medical,
                financial, marital, or personal outcome is guaranteed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {puja.traditionalBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="bg-white border border-[#E8D9C3] rounded-xl p-4 text-sm text-[#35251D]"
                  >
                    {benefit}
                  </div>
                ))}
              </div>
            </div>

            {/* 9. Complete Puja Vidhi */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#35251D]">
                Complete Puja Vidhi
              </h2>
              <div className="w-14 h-[1.5px] bg-[#D4A64A] my-4" aria-hidden="true" />
              <div className="divide-y divide-[#E8D9C3] border-y border-[#E8D9C3]">
                {puja.vidhiSteps.map((step, i) => (
                  <div key={step.title} className="py-4 flex items-start gap-4">
                    <span className="font-display text-xl font-semibold text-[#D4A64A] tabular-nums w-8 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#35251D]">{step.title}</h3>
                      <p className="text-sm text-[#665045] mt-1 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 10 & 14. Samagri & Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E8D9C3] rounded-2xl p-6">
                <h2 className="font-display text-xl font-semibold text-[#35251D] mb-4">
                  Samagri Required (Arranged)
                </h2>
                <ul className="space-y-2.5 text-sm text-[#665045]">
                  {puja.samagri.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#E87516] mt-0.5" aria-hidden="true">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-[#E8D9C3] rounded-2xl p-6">
                <h2 className="font-display text-xl font-semibold text-[#35251D] mb-4">
                  What Is Included in Booking
                </h2>
                <ul className="space-y-2.5 text-sm text-[#665045]">
                  {puja.includedInBooking.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#701F27] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 11, 12, 13. Timing & Muhurat */}
            <div className="bg-[#FBF2E4] border border-[#E8D9C3] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold text-[#701F27] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Duration
                </p>
                <p className="text-sm font-medium text-[#35251D] mt-1.5">{puja.duration}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#701F27] inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Recommended Dates
                </p>
                <p className="text-sm font-medium text-[#35251D] mt-1.5">{puja.recommendedDays}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#701F27] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Location
                </p>
                <p className="text-sm font-medium text-[#35251D] mt-1.5">{puja.location}</p>
              </div>
              <div className="md:col-span-3 pt-4 border-t border-[#E8D9C3] text-sm text-[#665045] leading-relaxed">
                <strong className="text-[#35251D]">Muhurat Note:</strong> {puja.muhuratNote}
              </div>
            </div>

            {/* 15. Available Puja Packages (inline selector) */}
            <div id="packages">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#35251D]">
                Available Puja Packages
              </h2>
              <p className="text-sm text-[#665045] mt-1 mb-6">
                Sample editable pricing in INR. Select a package to carry it directly into the
                booking flow.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {puja.packages.map((pkg) => {
                  const isSelected = pkg.id === activePackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`text-left rounded-xl p-5 border transition-all cursor-pointer flex flex-col ${
                        isSelected
                          ? 'bg-white border-[#E87516] ring-1 ring-[#E87516]/30 shadow-sm'
                          : 'bg-white border-[#E8D9C3] hover:border-[#701F27]/50'
                      }`}
                    >
                      <span className="text-xs text-[#701F27] font-medium">
                        {pkg.recommended ? 'Recommended' : pkg.subtitle}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#35251D] mt-1">
                        {pkg.name}
                      </span>
                      <span className="text-2xl font-bold text-[#701F27] tabular-nums mt-2">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="text-xs text-[#665045] mt-1">{pkg.pandits}</span>
                      <ul className="mt-4 pt-3 border-t border-[#E8D9C3] space-y-1.5 text-xs text-[#665045] flex-1">
                        {pkg.includes.slice(0, 3).map((inc) => (
                          <li key={inc} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#E87516] mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 16. Sample Reviews */}
            {puja.reviews.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#35251D] mb-2">
                  Devotee Reflections (Sample)
                </h2>
                <p className="text-xs text-[#665045] mb-5">
                  Illustrative sample feedback for frontend demonstration only.
                </p>
                <div className="space-y-4">
                  {puja.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-white border border-[#E8D9C3] rounded-xl p-5"
                    >
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#E87516] text-[#E87516]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-[#35251D] leading-relaxed">“{rev.comment}”</p>
                      <p className="text-xs text-[#665045] mt-3">
                        <strong className="text-[#701F27]">{rev.name}</strong> · {rev.city} ·{' '}
                        {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 17. FAQs */}
            {puja.faqs.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#35251D] mb-5">
                  Frequently Asked Questions
                </h2>
                <Accordion
                  items={puja.faqs.map((f, i) => ({
                    id: `${puja.slug}-faq-${i}`,
                    question: f.question,
                    answer: f.answer,
                  }))}
                />
              </div>
            )}
          </div>

          {/* Right Sticky Booking Sidebar (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E8D9C3] rounded-2xl p-6 shadow-sm">
              <p className="text-xs font-semibold text-[#701F27]">Reserve This Puja (Demo)</p>
              <h2 className="font-display text-2xl font-semibold text-[#35251D] mt-1">
                {puja.name}
              </h2>

              <div className="mt-5 pt-4 border-t border-[#E8D9C3]">
                <span className="text-xs text-[#665045]">Selected package</span>
                <div className="flex items-baseline justify-between gap-2 mt-1">
                  <span className="font-semibold text-[#35251D] text-sm">{activePackage.name}</span>
                  <span className="font-display text-2xl font-bold text-[#701F27] tabular-nums">
                    {formatINR(activePackage.price)}
                  </span>
                </div>
                <p className="text-xs text-[#665045] mt-1">
                  {activePackage.pandits} · {activePackage.duration}
                </p>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#35251D]">
                {puja.packages.map((pkg) => (
                  <label
                    key={pkg.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                      pkg.id === activePackage.id
                        ? 'border-[#E87516] bg-[#FFF9F0]'
                        : 'border-[#E8D9C3] hover:bg-[#FFF9F0]/50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="sidebar-pkg"
                        checked={pkg.id === activePackage.id}
                        onChange={() => setSelectedPkgId(pkg.id)}
                        className="accent-[#E87516]"
                      />
                      <span className="font-medium">{pkg.name}</span>
                    </span>
                    <span className="font-semibold tabular-nums">{formatINR(pkg.price)}</span>
                  </label>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-[#E8D9C3] space-y-2">
                <p className="text-[11px] font-semibold text-[#665045] uppercase tracking-wider">
                  Participation Modes
                </p>
                {availableModes.length === 0 ? (
                  <p className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    Currently unavailable for Online or Offline booking.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-xs">
                    {modeCfg.onlineEnabled && (
                      <div className="flex items-center justify-between gap-2">
                        <PujaModeBadge mode="ONLINE" compact />
                        <span className="font-semibold text-[#35251D] tabular-nums">
                          from {formatINR(modeCfg.onlinePrice)}
                        </span>
                      </div>
                    )}
                    {modeCfg.offlineEnabled && (
                      <div className="flex items-center justify-between gap-2">
                        <PujaModeBadge mode="OFFLINE" compact />
                        <span className="font-semibold text-[#35251D] tabular-nums">
                          from {formatINR(modeCfg.offlinePrice)}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {availableModes.length > 0 ? (
                <Link
                  to={`/book-puja?puja=${puja.slug}&package=${activePackage.id}`}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white font-semibold text-sm transition-colors"
                >
                  Book This Puja
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-5 w-full py-3.5 px-5 rounded-lg bg-stone-200 text-stone-600 font-semibold text-sm cursor-not-allowed"
                >
                  Booking Unavailable
                </button>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#E8D9C3] hover:border-[#701F27] text-[#35251D] hover:text-[#701F27] font-medium text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E87516]" aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              <p className="text-[11px] leading-relaxed text-[#665045] mt-4 pt-4 border-t border-[#E8D9C3]">
                Sample pricing shown in INR. Completing the booking generates a simulated local demo
                ID with no real payment charged.
              </p>
            </div>
          </aside>
        </div>

        {/* 18. Related Pujas */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#E8D9C3]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#35251D] mb-8">
              Related Pujas in Ujjain
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <PujaCard key={item.slug} puja={item} />
              ))}
            </div>
          </div>
        )}

        {/* Contextual Planning Links (Internal Cluster) */}
        <div className="mt-12 rounded-2xl border border-[#E8D9C3] bg-[#FBF2E4]/70 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#35251D]">
              Planning your visit or horoscope guidance?
            </h2>
            <p className="text-sm text-[#665045] mt-1">
              Pair this ritual with a personalized Janam Kundli or arrange local Ujjain darshan taxi travel.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/kundli-making"
              className="px-4 py-2 rounded-lg bg-white border border-[#E8D9C3] hover:border-[#701F27] text-xs font-semibold text-[#35251D]"
            >
              Kundli Making
            </Link>
            <Link
              to="/taxi-booking/ujjain-darshan"
              className="px-4 py-2 rounded-lg bg-white border border-[#E8D9C3] hover:border-[#701F27] text-xs font-semibold text-[#35251D]"
            >
              Ujjain Darshan Taxi
            </Link>
            <Link
              to="/cab-booking"
              className="px-4 py-2 rounded-lg bg-white border border-[#E8D9C3] hover:border-[#701F27] text-xs font-semibold text-[#35251D]"
            >
              Intercity Cab Booking
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Booking CTA (height ~60px) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E8D9C3] px-4 py-2.5 shadow-lg flex items-center justify-between gap-3 no-print">
        <div>
          <p className="text-[11px] text-[#665045] leading-tight truncate max-w-[160px]">
            {activePackage.name}
          </p>
          <p className="text-base font-bold text-[#701F27] tabular-nums leading-tight">
            {formatINR(activePackage.price)}
          </p>
        </div>
        <Link
          to={`/book-puja?puja=${puja.slug}&package=${activePackage.id}`}
          className="px-5 py-2.5 rounded-lg bg-[#E87516] text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Book Now
        </Link>
      </div>
    </>
  );
}

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Flame,
  HeartHandshake,
  MapPin,
  ScrollText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Seo, ORGANIZATION_SCHEMA } from '../../components/common/Seo';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PujaCard } from '../../components/puja/PujaCard';
import { TestimonialSlider } from '../../components/testimonials/TestimonialSlider';
import { Accordion } from '../../components/common/Accordion';
import { IMAGES } from '../../data/images';
import { POPULAR_PUJAS } from '../../data/pujas';
import { SACRED_PLACES } from '../../data/sacredPlaces';
import { FEATURED_PACKAGES } from '../../data/packages';
import { SAMPLE_TESTIMONIALS } from '../../data/testimonials';
import { ALL_FAQS } from '../../data/faqs';
import { useEffect, useState } from 'react';
import { blogApi } from '../../services/blogApi';
import { formatBlogDate } from '../../utils/blogHelpers';
import type { ManagedBlog } from '../../types/blog';
import { formatINR } from '../../utils/format';

export function HomePage() {
  const [latestBlogs, setLatestBlogs] = useState<ManagedBlog[]>([]);

  useEffect(() => {
    if (!blogApi.isEnabled()) return;
    let cancelled = false;
    blogApi
      .listPublished({ limit: 3 })
      .then((res) => {
        if (!cancelled) setLatestBlogs(res.data ?? []);
      })
      .catch(() => {
        if (!cancelled) setLatestBlogs([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const homeFaqs = ALL_FAQS.slice(0, 6).map((f) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      <Seo
        title="Ujjain Puja – Authentic Vedic Puja Booking in Ujjain"
        description="Explore and book traditional Hindu rituals including Mangal Dosh, Bhat Puja, Kaal Sarp Dosh, Navgraha Shanti, and Rudrabhishek in Ujjain, Madhya Pradesh."
        canonicalPath="/"
        schema={ORGANIZATION_SCHEMA}
      />

      {/* 1. Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#35251D]">
        <SafeImage
          src={IMAGES.heroTemple}
          alt="Grand carved sandstone temple complex in Ujjain illuminated during golden sunrise"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#24130D]/45 sm:bg-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#24130D]/90 via-[#351A13]/72 to-[#24130D]/35"
        />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F3E4BE] tracking-[0.08em] mb-4">
              <MapPin className="w-4 h-4 text-[#E87516]" aria-hidden="true" />
              Ujjain, Madhya Pradesh · <span className="font-devanagari">अवंतिकापुरी</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.12] tracking-tight">
              Book Sacred Pujas in the Divine City of Ujjain
            </h1>
            <p className="text-base sm:text-lg text-[#FFF9F0]/90 leading-relaxed mt-5 max-w-xl">
              Discover authentic Hindu rituals—from Mangal Dosh and Bhat Puja to Rudrabhishek—guided
              calmly by experienced Vedic pandits with transparent arrangements and complete samagri.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/pujas"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white font-semibold text-sm sm:text-[15px] transition-colors shadow-md whitespace-nowrap"
              >
                Explore Pujas
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-puja"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white/12 hover:bg-white/22 backdrop-blur-sm border border-[#F3E4BE]/55 text-white font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
              >
                Book Your Puja
              </Link>
            </div>
            <p className="text-xs text-[#F3E4BE]/80 mt-6">
              Frontend demonstration · Sample pricing & local demo bookings only
            </p>
          </div>
        </div>
      </section>

      {/* 2. Trust Indicators */}
      <section className="bg-[#FBF2E4] border-b border-[#E8D9C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: Users,
                title: 'Experienced Pandits',
                text: 'Traditionally trained Vedic acharyas familiar with Ujjain customs.',
              },
              {
                icon: ScrollText,
                title: 'Traditional Vedic Rituals',
                text: 'Authentic scripture-based vidhi, sankalp, and havan procedures.',
              },
              {
                icon: CalendarCheck,
                title: 'Easy Online Booking',
                text: 'Clear multi-step reservation experience with instant demo summary.',
              },
              {
                icon: HeartHandshake,
                title: 'Personalized Arrangements',
                text: 'Fresh samagri, language preferences, and family seating support.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#701F27]/8 text-[#701F27] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#35251D]">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#665045] mt-1">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Popular Pujas */}
      <section className="py-16 lg:py-20 bg-[#FFF9F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Sacred Offerings"
              title="Popular Pujas in Ujjain"
              subtitle="Explore deeply rooted Hindu ceremonies performed across Ujjain’s revered temples and Shipra River pavilions."
              align="left"
            />
            <Link
              to="/pujas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#701F27] hover:text-[#E87516] transition-colors whitespace-nowrap shrink-0"
            >
              View all 18 pujas
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_PUJAS.map((puja) => (
              <PujaCard key={puja.slug} puja={puja} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Perform Puja in Ujjain? */}
      <section className="py-16 lg:py-20 bg-[#FBF2E4] temple-lattice border-y border-[#E8D9C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[340px] border border-[#E8D9C3]">
              <SafeImage
                src={IMAGES.shipraGhat}
                alt="Evening oil lamps glowing peacefully along the sacred Shipra River ghats in Ujjain"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeading
                kicker="Ancient Spiritual Heritage"
                title="Why Perform Puja in Ujjain?"
                align="left"
              />
              <p className="text-[15.5px] leading-relaxed text-[#35251D]/90 mt-2">
                Revered in classical Puranas as one of India’s seven sacred cities (Sapta Puri),
                Ujjain rests along the tranquil banks of the Shipra River. It is home to Shri
                Mahakaleshwar—India’s only south-facing Jyotirlinga—and Mangalnath, long associated
                with traditional Mars pacification and Bhat Puja.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#665045] mt-4">
                Historically celebrated as the prime meridian of Indian astronomy (Jyotisha), this
                city unites Vedic scholarship, unbroken temple rituals, and heartfelt pilgrimage
                hospitality. Every ritual is approached with humility as a sincere spiritual
                observance, never as a guarantee of worldly results.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-7 border-t border-[#E8D9C3]">
                <div>
                  <p className="font-display text-2xl font-bold text-[#701F27] tabular-nums">1 of 12</p>
                  <p className="text-xs text-[#665045] mt-1">Sacred Jyotirlinga shrines in India</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#701F27] tabular-nums">18+</p>
                  <p className="text-xs text-[#665045] mt-1">Guided traditional pujas documented</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#701F27] tabular-nums">7</p>
                  <p className="text-xs text-[#665045] mt-1">Specialized ritual categories</p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#701F27] hover:text-[#E87516] transition-colors"
                >
                  Read about Ujjain’s heritage & our story
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-16 lg:py-20 bg-[#FFF9F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Devotee Commitment"
                title="Why Choose Ujjain Puja?"
                subtitle="Calm, transparent, and rooted in genuine respect for every visiting family."
                align="left"
              />
              <div className="mt-8 rounded-2xl overflow-hidden border border-[#E8D9C3] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.vedicPandits}
                  alt="Three experienced Vedic pandits reading sacred scriptures in a carved temple pavilion"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E8D9C3] border-y border-[#E8D9C3]">
              {[
                {
                  num: '01',
                  title: 'Experienced Vedic Pandits',
                  desc: 'Ceremonies are guided by learned local scholars practiced in classical Yajurveda and Rigveda recitations who explain ritual meaning gently in Hindi or English summaries.',
                },
                {
                  num: '02',
                  title: 'Traditional Ritual Procedures',
                  desc: 'Every puja honors authentic sequence—Sankalp, Gauri-Ganesh invocation, Kalash Sthapan, deity-specific chanting, Havan, and concluding Aarti—without rushing.',
                },
                {
                  num: '03',
                  title: 'Transparent Booking',
                  desc: 'Clear itemized sample package breakdowns upfront with no hidden temple add-ons or high-pressure upsells.',
                },
                {
                  num: '04',
                  title: 'Personalized Services',
                  desc: 'Tailored arrangements accommodating elders, young children, preferred chanting language, and visiting schedules.',
                },
                {
                  num: '05',
                  title: 'Dedicated Customer Support',
                  desc: 'Helpful guidance on traditional attire, travel connectivity from Indore airport or Ujjain Junction, and peaceful temple timing.',
                },
              ].map((item) => (
                <div key={item.num} className="py-5 flex items-start gap-5">
                  <span className="font-display text-2xl font-semibold text-[#D4A64A] tabular-nums shrink-0 mt-0.5">
                    {item.num}.
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#35251D]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#665045] mt-1.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. How Booking Works */}
      <section className="py-16 lg:py-20 bg-[#701F27] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Simple Four-Step Process"
            title="How Booking Works"
            subtitle="Plan your spiritual ceremony online in minutes using our clear frontend demo reservation flow."
            light
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                step: 'Step 1',
                title: 'Select Your Puja',
                desc: 'Browse our 18 detailed rituals, read the full vidhi, and pick a suitable package tier.',
              },
              {
                step: 'Step 2',
                title: 'Choose Date & Preferences',
                desc: 'Pick your preferred date, morning/afternoon/evening slot, language, and pavilion setting.',
              },
              {
                step: 'Step 3',
                title: 'Enter Your Details',
                desc: 'Share basic devotee details, optional gotra, and contact preferences with live validation.',
              },
              {
                step: 'Step 4',
                title: 'Confirm Booking',
                desc: 'Review the itemized sample summary and generate a printable demo confirmation ID.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white/8 border border-[#D4A64A]/35 rounded-xl p-6 flex flex-col"
              >
                <span className="text-xs font-semibold text-[#F3E4BE] tracking-wide mb-2">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-[#FFF9F0]/80 leading-relaxed mt-2.5">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/book-puja"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white font-semibold text-sm transition-colors"
            >
              Start Demo Booking
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Sacred Ujjain */}
      <section className="py-16 lg:py-20 bg-[#FFF9F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Pilgrimage Landmarks"
            title="Sacred Places of Ujjain"
            subtitle="Experience the timeless temples, river ghats, and scholarly hermitages surrounding your ceremony."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {SACRED_PLACES.map((place, idx) => (
              <article
                key={place.name}
                className={`bg-white border border-[#E8D9C3] rounded-xl overflow-hidden flex flex-col ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${idx === 0 ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[16/10]'}`}>
                  <SafeImage
                    src={place.image}
                    alt={place.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#665045] mb-1.5">
                    <span className="font-devanagari text-[#701F27]">{place.sanskritName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.distance}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#35251D]">
                    {place.name}
                  </h3>
                  <p className="text-sm text-[#665045] leading-relaxed mt-2">
                    {place.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Puja Packages */}
      <section className="py-16 lg:py-20 bg-[#FBF2E4] border-y border-[#E8D9C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Transparent Sample Packages"
            title="Featured Puja Packages"
            subtitle="Choose a comfortable level of arrangement—every package uses editable illustrative pricing for this demo."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12 items-stretch">
            {FEATURED_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-7 flex flex-col bg-white border ${
                  pkg.recommended
                    ? 'border-[#E87516] shadow-md ring-1 ring-[#E87516]/20'
                    : 'border-[#E8D9C3]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-medium text-[#701F27]">
                    {pkg.recommended ? 'Most Chosen Option' : 'Standard Tier'}
                  </span>
                  <span className="text-xs text-[#665045]">{pkg.duration}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#35251D]">{pkg.name}</h3>
                <p className="text-sm text-[#665045] mt-1.5">{pkg.tagline}</p>

                <div className="mt-6 pb-6 border-b border-[#E8D9C3]">
                  <span className="text-xs text-[#665045]">Sample estimate from</span>
                  <p className="font-display text-3xl font-bold text-[#701F27] tabular-nums mt-0.5">
                    {formatINR(pkg.samplePrice)}
                  </p>
                  <p className="text-xs text-[#665045] mt-1">{pkg.pandits}</p>
                </div>

                <ul className="mt-6 space-y-3 flex-1 text-sm text-[#35251D]">
                  {pkg.highlights.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#E87516] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to={`/book-puja?puja=${pkg.targetPujaSlug}`}
                    className={`w-full inline-flex items-center justify-center py-3 px-4 rounded-lg text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? 'bg-[#E87516] hover:bg-[#C8600D] text-white'
                        : 'bg-[#701F27] hover:bg-[#54151B] text-white'
                    }`}
                  >
                    Select & Customize
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-16 lg:py-20 bg-[#FFF9F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Sample Devotee Reflections"
            title="Words from Visiting Families"
            subtitle="Illustrative sample testimonials showing how family stories appear in the live platform—not verified external reviews."
          />
          <div className="mt-10">
            <TestimonialSlider testimonials={SAMPLE_TESTIMONIALS} />
          </div>
          <div className="text-center mt-8">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#701F27] hover:text-[#E87516] transition-colors"
            >
              Read all sample testimonials
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="py-16 lg:py-20 bg-[#FBF2E4] border-y border-[#E8D9C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Helpful Information"
            title="Frequently Asked Questions"
            subtitle="Clear answers about traditional etiquette, samagri arrangements, and our frontend demo booking system."
          />
          <div className="mt-10">
            <Accordion items={homeFaqs} />
          </div>
          <div className="text-center mt-8">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#701F27] hover:text-[#E87516] transition-colors"
            >
              Browse all categorized FAQs
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Latest Blogs (Dynamic from MongoDB) */}
      {latestBlogs.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#FFF9F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Spiritual Knowledge"
                title="Latest Articles & Guides"
                subtitle="Thoughtful reading on Ujjain’s temple history, Vedic rituals, and respectful pilgrimage planning."
                align="left"
              />
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#701F27] hover:text-[#E87516] transition-colors whitespace-nowrap shrink-0"
              >
                All articles
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestBlogs.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-[#E8D9C3] rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                >
                  <Link to={`/blog/${encodeURIComponent(post.slug)}`} className="block aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={post.featuredImage}
                      alt={post.featuredImageAltText || post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-[#665045] mb-2">
                      {post.category} · {formatBlogDate(post.publishedAt)}
                    </p>
                    <Link to={`/blog/${encodeURIComponent(post.slug)}`}>
                      <h3 className="font-display text-xl font-semibold text-[#35251D] group-hover:text-[#701F27] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#665045] leading-relaxed mt-2.5 flex-1">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog/${encodeURIComponent(post.slug)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#701F27] hover:text-[#E87516] mt-5 transition-colors"
                    >
                      Read article
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Taxi & Cab Booking Discovery Strip */}
      <section className="py-14 lg:py-16 bg-[#FBF2E4] border-t border-[#E8D9C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium text-[#701F27] tracking-[0.08em]">
              Pilgrimage &amp; Regional Travel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#35251D] leading-tight">
              Need a Taxi or Cab for Darshan &amp; Intercity Travel?
            </h2>
            <p className="text-[15px] text-[#665045] leading-relaxed max-w-2xl">
              Request local sightseeing taxis for Ujjain, Nalkheda, Omkareshwar, and Indore, or
              intercity cabs between regional cities — confirmed directly with our team with no
              advance online payment required.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              to="/taxi-booking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#701F27] hover:bg-[#54151B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Taxi &amp; Cab Booking
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/cab-booking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#701F27]/30 bg-white hover:bg-[#FFF9F0] text-[#701F27] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Long-Distance Cab
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="py-16 lg:py-20 bg-[#35251D] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Flame className="w-8 h-8 text-[#D4A64A] mx-auto mb-4" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
            Begin Your Sacred Journey in Ujjain
          </h2>
          <p className="text-base text-[#FFF9F0]/80 leading-relaxed mt-4 max-w-2xl mx-auto">
            Explore authentic Vedic rituals, review complete procedure guides, and try our seamless
            6-step online booking experience built for devotees across India and worldwide.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-puja"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white font-semibold text-sm transition-colors"
            >
              Book Your Puja
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#F3E4BE]/50 text-[#F3E4BE] hover:bg-white/10 font-semibold text-sm transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Speak With Our Coordinator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

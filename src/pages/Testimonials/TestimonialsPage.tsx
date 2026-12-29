import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Seo } from '../../components/common/Seo';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { TestimonialSlider } from '../../components/testimonials/TestimonialSlider';
import { SAMPLE_TESTIMONIALS } from '../../data/testimonials';

export function TestimonialsPage() {
  return (
    <>
      <Seo
        title="Sample Devotee Testimonials"
        description="Read clearly labeled illustrative devotee reflections from sample visits for Mangal Dosh, Bhat Puja, Navgraha, and Rudrabhishek ceremonies in Ujjain."
        canonicalPath="/testimonials"
      />

      <section className="bg-[#FBF2E4] border-b border-[#E8D9C3] temple-lattice">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Testimonials' }]} />
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#35251D] mt-4">
            Devotee Reflections
          </h1>
          <p className="text-[15.5px] text-[#665045] max-w-2xl mt-3 leading-relaxed">
            The entries below are clearly identified sample testimonials created solely to
            demonstrate the layout of devotee feedback—they are not fabricated verified reviews.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="max-w-4xl mx-auto">
          <TestimonialSlider testimonials={SAMPLE_TESTIMONIALS} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="bg-white border border-[#E8D9C3] rounded-xl p-6 flex flex-col"
            >
              <div className="flex items-center gap-1 mb-3" aria-label={`Sample rating ${t.rating} out of 5`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#E87516] text-[#E87516]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-[#35251D] leading-relaxed flex-1">“{t.quote}”</p>
              <div className="mt-5 pt-4 border-t border-[#E8D9C3]">
                <p className="font-semibold text-[#701F27] text-sm">{t.name}</p>
                <p className="text-xs text-[#665045] mt-0.5">
                  {t.city}, {t.state} · {t.pujaPerformed}
                </p>
                <p className="text-[11px] text-[#665045]/80 mt-1">{t.date}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/book-puja"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white font-semibold text-sm transition-colors"
          >
            Try the Demo Booking Flow
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

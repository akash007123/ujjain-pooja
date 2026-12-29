import { Link } from 'react-router-dom';
import { Seo } from '../../components/common/Seo';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';

type LegalKey = 'privacy' | 'terms' | 'cancellation' | 'booking';

const LEGAL_CONTENT: Record<
  LegalKey,
  {
    title: string;
    path: string;
    updated: string;
    summary: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    updated: 'December 2026 (Sample Template)',
    summary:
      'How information entered inside this frontend-only Ujjain Puja demonstration is handled locally in your browser.',
    sections: [
      {
        heading: '1. Local Browser Storage Only',
        body: 'In this initial frontend-only build, demo booking forms do not transmit your personal information to any remote server or third-party database. Any booking history saved during testing resides solely in your browser’s localStorage and can be cleared anytime from the Book Puja page.',
      },
      {
        heading: '2. External Links & WhatsApp',
        body: 'Optional links to WhatsApp open the external WhatsApp messaging service with a pre-filled text draft. Please review WhatsApp’s own privacy terms before sharing personal information.',
      },
      {
        heading: '3. Future Production Notice',
        body: 'Before launching a live backend version with real reservations or payments, replace this template with a legally reviewed privacy policy specifying your data controller, retention periods, and user deletion rights.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    path: '/terms-and-conditions',
    updated: 'December 2026 (Sample Template)',
    summary:
      'General terms governing use of the Ujjain Puja informational and demo booking platform.',
    sections: [
      {
        heading: '1. Informational & Spiritual Disclaimer',
        body: 'All content regarding Hindu rituals, astrology (Jyotisha), and temple traditions is provided respectfully for cultural and devotional guidance. Ujjain Puja makes no guarantees of cures, marriage timelines, financial outcomes, or specific life events.',
      },
      {
        heading: '2. Independent Platform Notice',
        body: 'This website is not operated by or affiliated with the Shri Mahakaleshwar Temple Management Committee or any government body. Official inner sanctum tickets and Bhasma Aarti passes remain governed exclusively by official temple authorities.',
      },
      {
        heading: '3. Demonstration State',
        body: 'Prices, availability indicators, pandit profiles, and testimonials shown in this release are sample placeholders demonstrating platform functionality only.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & Refund Policy',
    path: '/cancellation-refund-policy',
    updated: 'December 2026 (Sample Template)',
    summary:
      'Illustrative devotee-friendly cancellation and rescheduling policy template for future live operations.',
    sections: [
      {
        heading: '1. No Payments Charged in Demo Mode',
        body: 'Because this frontend build does not process any financial transaction or collect payment details, no real charges or refunds apply.',
      },
      {
        heading: '2. Sample Live Rescheduling Framework',
        body: 'In a connected production deployment, devotees may typically request a free date reschedule up to 72 hours prior to the ceremony if travel delays occur or panchang guidance changes.',
      },
      {
        heading: '3. Sample Cancellation Terms',
        body: 'Live policy terms should clearly state applicable cut-off windows, perishable floral/samagri costs already procured, and expected refund processing timelines once payment integration is added.',
      },
    ],
  },
  booking: {
    title: 'Booking Policy',
    path: '/booking-policy',
    updated: 'December 2026 (Sample Template)',
    summary:
      'Guidelines explaining ritual etiquette, arrival timing, and sample reservation steps.',
    sections: [
      {
        heading: '1. Arrival & Traditional Attire',
        body: 'Devotees are encouraged to arrive 20 minutes ahead of their chosen slot wearing clean traditional Indian attire suitable for temple courtyards and river ghats.',
      },
      {
        heading: '2. Personalized Sankalp Information',
        body: 'Optional details such as Gotra and family names help pandits prepare the traditional sankalp smoothly. Health and comfort always take priority over strict fasting.',
      },
      {
        heading: '3. Simulated Booking IDs',
        body: 'Confirmation codes beginning with “UJP-” generated in this application are local demo references only and do not reserve an actual temple pavilion or priest.',
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalKey }) {
  const doc = LEGAL_CONTENT[type];

  return (
    <>
      <Seo title={doc.title} description={doc.summary} canonicalPath={doc.path} />

      <section className="bg-[#FBF2E4] border-b border-[#E8D9C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: doc.title }]} />
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#35251D] mt-4">
            {doc.title}
          </h1>
          <p className="text-xs text-[#665045] mt-2">Last updated: {doc.updated}</p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <p className="text-[15.5px] text-[#35251D]/90 leading-relaxed">{doc.summary}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="bg-white border border-[#E8D9C3] rounded-xl p-6">
            <h2 className="font-display text-xl font-semibold text-[#701F27]">{s.heading}</h2>
            <p className="text-sm text-[#665045] leading-relaxed mt-2">{s.body}</p>
          </section>
        ))}

        <div className="pt-4 flex flex-wrap gap-4 text-sm text-[#701F27]">
          <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="hover:underline">Terms & Conditions</Link>
          <Link to="/cancellation-refund-policy" className="hover:underline">Cancellation & Refund</Link>
          <Link to="/booking-policy" className="hover:underline">Booking Policy</Link>
        </div>
      </article>
    </>
  );
}

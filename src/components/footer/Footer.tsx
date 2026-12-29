import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { POPULAR_PUJAS } from '../../data/pujas';
import { SITE_CONFIG } from '../../data/images';
import { buildWhatsAppLink } from '../../utils/format';

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    'Namaste, I have a question about traditional pujas in Ujjain.'
  );

  return (
    <footer className="bg-[#35251D] text-[#FFF9F0]/90 border-t-2 border-[#D4A64A] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="font-display text-2xl font-bold text-white tracking-tight">
              {SITE_CONFIG.brandName}
            </Link>
            <p className="font-devanagari text-sm text-[#D4A64A] mt-1">
              {SITE_CONFIG.sanskritTag} · अवंतिकापुरी
            </p>
            <p className="text-sm leading-relaxed text-[#FFF9F0]/75 mt-4">
              An authentic devotional guide and frontend demonstration booking platform helping
              families discover traditional Hindu rituals performed by experienced Vedic pandits in
              Ujjain, Madhya Pradesh.
            </p>
            <div className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F3E4BE] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E87516]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Popular Pujas */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Popular Pujas</h3>
            <ul className="space-y-2.5 text-sm">
              {POPULAR_PUJAS.slice(0, 6).map((puja) => (
                <li key={puja.slug}>
                  <Link
                    to={`/pujas/${puja.slug}`}
                    className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                  >
                    {puja.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/pujas"
                  className="text-[#D4A64A] font-medium hover:underline inline-block mt-1"
                >
                  Explore all 18 pujas
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/puja-categories"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Puja Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/kundli-making"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Kundli Making
                </Link>
              </li>
              <li>
                <Link
                  to="/taxi-booking"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Taxi &amp; Cab Booking
                </Link>
              </li>
              <li>
                <Link
                  to="/cab-booking"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Long-Distance Cab
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/testimonials"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors">
                  Knowledge Blog
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#FFF9F0]/75 hover:text-[#D4A64A] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-[#FFF9F0]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A64A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A64A] shrink-0" aria-hidden="true" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4A64A] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Policies & Demo Disclosure */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-[#FFF9F0]/65">
          <p className="max-w-2xl leading-relaxed">
            © 2026 Ujjain Puja. Frontend demonstration only — sample pricing, testimonials, and
            simulated booking records are stored locally in your browser. Not affiliated with any
            official temple trust.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/login" className="text-[#F3E4BE] hover:text-[#D4A64A] transition-colors whitespace-nowrap">
              Devotee Login
            </Link>
            <Link to="/admin/login" className="text-[#F3E4BE] hover:text-[#D4A64A] transition-colors whitespace-nowrap">
              Admin Portal
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#D4A64A] transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#D4A64A] transition-colors whitespace-nowrap"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/cancellation-refund-policy"
              className="hover:text-[#D4A64A] transition-colors whitespace-nowrap"
            >
              Cancellation & Refund
            </Link>
            <Link to="/booking-policy" className="hover:text-[#D4A64A] transition-colors whitespace-nowrap">
              Booking Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { POPULAR_PUJAS } from '../../data/pujas';
import { SITE_CONFIG } from '../../data/images';
import { buildWhatsAppLink } from '../../utils/format';
import { useUserAuth } from '../../auth/UserAuthContext';

export function Header() {
  const { isAuthenticated: isUserSignedIn } = useUserAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pujasOpen, setPujasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setPujasOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPujasOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPujasOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#701F27] border-[#E87516]'
        : 'text-[#35251D] border-transparent hover:text-[#E87516]'
    }`;

  const whatsappUrl = buildWhatsAppLink(
    'Namaste, I would like information about booking a traditional puja in Ujjain.'
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-200 ${
        scrolled
          ? 'bg-[#FFF9F0]/96 backdrop-blur-md shadow-sm border-b border-[#E8D9C3]'
          : 'bg-[#FFF9F0] border-b border-[#E8D9C3]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean display wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-bold tracking-tight text-[#701F27] whitespace-nowrap shrink-0 hover:text-[#54151B] transition-colors"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setPujasOpen((v) => !v)}
              aria-expanded={pujasOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#35251D] hover:text-[#E87516] transition-colors cursor-pointer"
            >
              Pujas
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  pujasOpen ? 'rotate-180 text-[#E87516]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {pujasOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#E8D9C3] rounded-xl shadow-xl py-2.5 z-50"
                >
                  <div className="px-4 pb-2 mb-1 border-b border-[#E8D9C3]/80 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#701F27]">Popular Pujas</span>
                    <Link
                      to="/pujas"
                      className="text-xs font-medium text-[#E87516] hover:underline whitespace-nowrap"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="py-1">
                    {POPULAR_PUJAS.map((puja) => (
                      <Link
                        key={puja.slug}
                        to={`/pujas/${puja.slug}`}
                        role="menuitem"
                        className="block px-4 py-2 text-sm text-[#35251D] hover:bg-[#FFF9F0] hover:text-[#701F27] transition-colors"
                      >
                        {puja.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/puja-categories" className={navLinkClass}>
            Categories
          </NavLink>
          <NavLink to="/kundli-making" className={navLinkClass}>
            Kundli Making
          </NavLink>
          <NavLink to="/taxi-booking" className={navLinkClass}>
            Taxi &amp; Cab
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Auth link + Primary CTA (+ mobile hamburger) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={isUserSignedIn ? '/user/dashboard' : '/login'}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#E8D9C3] bg-white hover:bg-[#FBF2E4] text-[#701F27] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            {isUserSignedIn ? 'Dashboard' : 'Login'}
          </Link>
          <Link
            to="/book-puja"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm"
          >
            Book Puja
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E8D9C3] bg-white text-[#35251D] hover:text-[#701F27] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/45 z-[70] lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation drawer"
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[88vw] bg-[#FFF9F0] z-[80] shadow-2xl flex flex-col lg:hidden overflow-y-auto"
            >
              <div className="h-16 px-5 border-b border-[#E8D9C3] flex items-center justify-between shrink-0">
                <span className="font-display text-xl font-bold text-[#701F27]">
                  {SITE_CONFIG.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-[#35251D] hover:bg-[#FBF2E4] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 flex-1 space-y-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'All Pujas', to: '/pujas' },
                  { label: 'Puja Categories', to: '/puja-categories' },
                  { label: 'Kundli Making', to: '/kundli-making' },
                  { label: 'Taxi & Cab Booking', to: '/taxi-booking' },
                  { label: 'Long-Distance Cab', to: '/cab-booking' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Gallery', to: '/gallery' },
                  { label: 'Testimonials', to: '/testimonials' },
                  { label: 'Blog', to: '/blog' },
                  { label: 'FAQs', to: '/faqs' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#701F27] text-white'
                          : 'text-[#35251D] hover:bg-[#FBF2E4]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="pt-5 mt-5 border-t border-[#E8D9C3]">
                  <p className="px-3.5 text-xs font-semibold text-[#701F27] mb-2">
                    Popular Pujas
                  </p>
                  <div className="space-y-1">
                    {POPULAR_PUJAS.slice(0, 5).map((puja) => (
                      <Link
                        key={puja.slug}
                        to={`/pujas/${puja.slug}`}
                        className="block px-3.5 py-1.5 text-sm text-[#665045] hover:text-[#E87516]"
                      >
                        {puja.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#E8D9C3] bg-[#FBF2E4] space-y-2.5 shrink-0">
                <Link
                  to="/book-puja"
                  className="w-full inline-flex items-center justify-center py-3 px-4 rounded-lg bg-[#E87516] text-white font-semibold text-sm hover:bg-[#C8600D] transition-colors"
                >
                  Book Your Puja
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={isUserSignedIn ? '/user/dashboard' : '/login'}
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-[#701F27] text-white font-semibold text-xs hover:bg-[#54151B]"
                  >
                    {isUserSignedIn ? 'My Dashboard' : 'Devotee Login'}
                  </Link>
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg border border-[#701F27]/30 bg-white text-[#701F27] font-semibold text-xs hover:bg-[#FFF9F0]"
                  >
                    Sign Up
                  </Link>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-[#701F27]/25 bg-white text-[#701F27] font-medium text-xs hover:bg-[#FFF9F0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <Link
                  to="/admin/login"
                  className="block text-center text-[11px] text-[#665045] hover:text-[#701F27] pt-1"
                >
                  Admin Portal Login
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

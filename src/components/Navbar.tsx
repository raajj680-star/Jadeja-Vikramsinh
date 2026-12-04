import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { Phone, MessageCircle, Mail, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
  isHeroVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onRouteChange,
  onOpenQuoteModal,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // The header navigation bar is always visible across all pages, including the first page
  const isHomepage = currentRoute === 'home';
  const isTransparent = isHomepage && !isScrolled;

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Company', route: 'company' },
    { label: 'Products', route: 'products' },
    { label: 'Quality', route: 'quality' },
    { label: 'Founder', route: 'founder' },
    { label: 'Contact', route: 'contact' },
  ];

  return (
    <header
      id="main-navigation-bar"
      className="fixed top-0 left-0 right-0 z-50 flex flex-col justify-center"
      style={{
        backgroundColor: isTransparent ? 'transparent' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: isTransparent ? 'none' : 'blur(16px)',
        WebkitBackdropFilter: isTransparent ? 'none' : 'blur(16px)',
        boxShadow: isTransparent ? 'none' : '0 4px 20px -2px rgba(6, 42, 82, 0.08)',
        borderBottom: isTransparent ? 'none' : '1px solid rgba(226, 232, 240, 0.8)',
        opacity: 1,
        transform: 'translateY(0)',
        pointerEvents: 'auto',
        transition:
          'opacity 450ms cubic-bezier(0.16, 1, 0.3, 1), transform 450ms cubic-bezier(0.16, 1, 0.3, 1), background-color 300ms ease, box-shadow 300ms ease, border-color 300ms ease',
      }}
    >
      <div
        className={`w-full mx-auto px-4 sm:px-6 lg:px-8 py-2.5 md:py-3 flex items-center justify-between min-h-[64px] transition-colors duration-300 ${
          isTransparent ? 'bg-transparent' : 'bg-white'
        }`}
        style={{
          maxWidth: '1400px',
          width: '1400px',
          height: '100.969px',
          backgroundColor: isTransparent ? 'transparent' : '#ffffff',
          paddingTop: '12px',
          paddingLeft: '45px',
        }}
      >
        {/* Original Apex Carbon Industries Logo */}
        <button
          onClick={() => {
            onRouteChange('home');
            setIsMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none text-left cursor-pointer group flex-shrink-0"
          aria-label="Apex Carbon Industries Home"
        >
          <Logo
            variant="dark"
            size="md"
            className="w-[197px] max-w-[197px]"
            imageStyle={{ width: '197px' }}
          />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold uppercase tracking-widest">
          {navLinks.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => {
                  onRouteChange(item.route);
                  if (currentRoute === 'home' && item.route === 'products') {
                    const el = document.getElementById('products-section');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                      return;
                    }
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative py-2 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#D6A62C]'
                    : 'text-[#062A52] hover:text-[#0756A8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D6A62C]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA & Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://wa.me/916359835322"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0756A8]"
            title="Chat on WhatsApp (+91 63598 35322)"
          >
            <MessageCircle className="w-4 h-4 text-[#D6A62C]" />
            <span className="hidden xl:inline">+91 63598 35322</span>
          </a>

          <a
            href="mailto:apexcarbonindustries@gmail.com"
            className="transition-colors hidden 2xl:flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0756A8]"
            title="Send Email (apexcarbonindustries@gmail.com)"
          >
            <Mail className="w-3.5 h-3.5 text-[#0756A8]" />
            <span>apexcarbonindustries@gmail.com</span>
          </a>

          <button
            onClick={() => onOpenQuoteModal()}
            id="nav-get-quote-button"
            className="bg-[#0756A8] hover:bg-[#062A52] text-white px-6 py-2.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm flex items-center gap-2"
          >
            <span>Get Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D6A62C]" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => onOpenQuoteModal()}
            className="bg-[#0756A8] text-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-none shadow-xs"
          >
            Quote
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#062A52] hover:text-[#0756A8] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-6 space-y-4 shadow-xl animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => {
                    onRouteChange(item.route);
                    setIsMobileMenuOpen(false);
                    if (currentRoute === 'home' && item.route === 'products') {
                      const el = document.getElementById('products-section');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth' });
                        return;
                      }
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left py-2 px-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#0756A8] border-l-4 border-[#D6A62C]'
                      : 'text-[#062A52] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="tel:+916359835322"
              className="flex items-center gap-2 text-xs font-bold text-slate-700 py-1"
            >
              <Phone className="w-4 h-4 text-[#0756A8]" />
              <span>Call: +91 63598 35322</span>
            </a>
            <a
              href="https://wa.me/916359835322"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold text-emerald-600 py-1"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="mailto:apexcarbonindustries@gmail.com"
              className="flex items-center gap-2 text-xs font-bold text-slate-700 py-1 break-all"
            >
              <Mail className="w-4 h-4 text-[#0756A8]" />
              <span>apexcarbonindustries@gmail.com</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onRouteChange: (route: PageRoute) => void;
  onOpenQuoteModal: (productSlug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onRouteChange,
  onOpenQuoteModal,
}) => {
  return (
    <footer
      id="main-footer"
      className="bg-[#062A52] text-white border-t border-[#0756A8]/40 relative overflow-hidden"
    >
      {/* Top Gold Accent Line */}
      <div className="w-full h-[2px] bg-[#D6A62C]" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => {
                onRouteChange('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="focus:outline-none text-left cursor-pointer"
            >
              <Logo variant="light" size="md" imageStyle={{ width: '197px' }} />
            </button>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Manufacturer & Supplier of premium Activated Carbon Powder, High-Density Wood Charcoal, and Seasoned Industrial Firewood in Bhuj, Kachchh, Gujarat, India.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/916359835322"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors rounded-none shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="tel:+916359835322"
                className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors border border-white/20 rounded-none"
              >
                <Phone className="w-4 h-4 text-[#D6A62C]" />
                <span>+91 63598 35322</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-[1px] bg-[#D6A62C]" />
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A62C]">
                Navigation
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button
                  onClick={() => {
                    onRouteChange('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onRouteChange('company');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Company
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onRouteChange('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onRouteChange('quality');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Quality & Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onRouteChange('founder');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Founder
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onRouteChange('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Products List */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-[1px] bg-[#D6A62C]" />
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A62C]">
                Carbon Products
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      onRouteChange(`product-${p.slug}` as PageRoute);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors text-left flex items-center justify-between w-full group cursor-pointer"
                  >
                    <span>{p.name}</span>
                    <span className="text-[10px] text-[#D6A62C] opacity-0 group-hover:opacity-100 transition-opacity font-bold uppercase">
                      {p.price ? p.price : 'Inquire'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant & Logistics Hub */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-[1px] bg-[#D6A62C]" />
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A62C]">
                Plant & Logistics
              </h4>
            </div>
            <div className="text-xs text-gray-300 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6A62C] flex-shrink-0 mt-0.5" />
                <span>49JM+2V, Virani – Nabhoi, Kachchh, Gujarat – 370445, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6A62C] flex-shrink-0" />
                <a href="tel:+916359835322" className="hover:text-white transition-colors">
                  +91 63598 35322
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href="https://wa.me/916359835322"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +91 63598 35322
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6A62C] flex-shrink-0" />
                <a
                  href="mailto:apexcarbonindustries@gmail.com"
                  className="hover:text-white transition-colors break-all text-[11px]"
                >
                  apexcarbonindustries@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full py-2.5 px-4 bg-[#0756A8] hover:bg-[#06488d] text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 border border-[#D6A62C]/40 rounded-none cursor-pointer"
              >
                <span>Request B2B Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D6A62C]" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © 2026 <strong className="text-white">Apex Carbon Industries</strong>. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-gray-400 text-[11px] uppercase tracking-wider">
            <span>Pure Carbon • Powerful Performance</span>
            <span>•</span>
            <span>Nani Virani, Kachchh, Gujarat</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

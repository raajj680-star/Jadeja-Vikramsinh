import React, { useState, useEffect } from 'react';
import { PageRoute, Product } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroCinematic } from './components/HeroCinematic';
import { ProductSection } from './components/ProductSection';
import { CompanyPage } from './components/CompanyPage';
import { FounderPage } from './components/FounderPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { QualitySection } from './components/QualitySection';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { QuickQuoteModal } from './components/QuickQuoteModal';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteProductSlug, setQuoteProductSlug] = useState<string | undefined>(undefined);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Hash route parsing for shareable URLs
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash || hash === 'home') {
        setCurrentRoute('home');
        setSelectedProduct(null);
      } else if (hash === 'company') {
        setCurrentRoute('company');
        setSelectedProduct(null);
      } else if (hash === 'founder') {
        setCurrentRoute('founder');
        setSelectedProduct(null);
      } else if (hash === 'products') {
        setCurrentRoute('products');
        setSelectedProduct(null);
      } else if (hash === 'quality') {
        setCurrentRoute('quality');
        setSelectedProduct(null);
      } else if (hash === 'contact') {
        setCurrentRoute('contact');
        setSelectedProduct(null);
      } else if (hash.startsWith('product/')) {
        const slug = hash.replace('product/', '');
        const found = PRODUCTS.find((p) => p.slug === slug);
        if (found) {
          setSelectedProduct(found);
          setCurrentRoute(`product-${slug}` as PageRoute);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Track scroll position for Scroll-to-top button & mobile bottom bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      setShowScrollTop(window.scrollY > 400);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (route: PageRoute) => {
    setCurrentRoute(route);
    if (route === 'home') {
      window.location.hash = '';
      setSelectedProduct(null);
    } else if (route.startsWith('product-')) {
      const slug = route.replace('product-', '');
      const found = PRODUCTS.find((p) => p.slug === slug);
      if (found) {
        setSelectedProduct(found);
        window.location.hash = `product/${slug}`;
      }
    } else {
      window.location.hash = route;
      setSelectedProduct(null);
    }
  };

  const handleOpenQuoteModal = (productSlug?: string) => {
    setQuoteProductSlug(productSlug);
    setIsQuoteModalOpen(true);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo(`product-${product.slug}` as PageRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToProducts = () => {
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('home');
      setTimeout(() => {
        const target = document.getElementById('products-section');
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1118] flex flex-col selection:bg-[#0756A8] selection:text-white font-sans">
      {/* 1. Universal Top Navigation Bar */}
      <Navbar
        currentRoute={currentRoute}
        onRouteChange={navigateTo}
        onOpenQuoteModal={handleOpenQuoteModal}
        isHeroVisible={currentRoute === 'home'}
      />

      {/* 2. Route Rendering */}
      <main className="flex-1 w-full">
        {/* HOMEPAGE ROUTE */}
        {currentRoute === 'home' && (
          <>
            {/* Cinematic Fullscreen Company Hero (Minimal, 1 brand line, 1 CTA, pure film motion) */}
            <HeroCinematic onExploreClick={scrollToProducts} />

            {/* Seamless Transition to Pure White Product Showcase */}
            <ProductSection
              onSelectProduct={handleSelectProduct}
              onOpenQuoteModal={handleOpenQuoteModal}
            />

            {/* Quality Process Section */}
            <QualitySection onOpenQuoteModal={() => handleOpenQuoteModal()} />

            {/* Contact Section Preview */}
            <ContactPage />
          </>
        )}

        {/* DEDICATED COMPANY ROUTE (/company) */}
        {currentRoute === 'company' && (
          <CompanyPage
            onExploreProducts={() => navigateTo('products')}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {/* DEDICATED FOUNDER ROUTE (/founder) */}
        {currentRoute === 'founder' && (
          <FounderPage
            onExploreProducts={() => navigateTo('products')}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {/* DEDICATED PRODUCTS ROUTE */}
        {currentRoute === 'products' && (
          <div className="pt-20">
            <ProductSection
              onSelectProduct={handleSelectProduct}
              onOpenQuoteModal={handleOpenQuoteModal}
              containerStyle={{ marginTop: '-88px' }}
            />
          </div>
        )}

        {/* DEDICATED QUALITY ROUTE */}
        {currentRoute === 'quality' && (
          <div className="pt-20">
            <QualitySection onOpenQuoteModal={() => handleOpenQuoteModal()} />
          </div>
        )}

        {/* DEDICATED CONTACT ROUTE (/contact) */}
        {currentRoute === 'contact' && (
          <ContactPage initialProductSlug={quoteProductSlug} />
        )}

        {/* INDIVIDUAL PRODUCT DETAIL ROUTE */}
        {currentRoute.startsWith('product-') && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => navigateTo('products')}
            onSelectProduct={handleSelectProduct}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}
      </main>

      {/* 3. Universal Dark Deep Apex Navy Footer */}
      <Footer
        onRouteChange={navigateTo}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* 4. Quick Quote Modal */}
      <QuickQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        defaultProductSlug={quoteProductSlug}
      />

      {/* 5. Desktop Floating WhatsApp & Scroll-to-Top Actions */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-end gap-3">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 rounded-full bg-white text-[#062A52] hover:text-[#0756A8] shadow-lg border border-slate-200 transition-all hover:scale-105 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href="https://wa.me/916359835322?text=Hello%20Apex%20Carbon%20Industries,%20I%20would%20like%20to%20inquire%20about%20your%20carbon%20products."
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-900/20 hover:scale-105 transition-all cursor-pointer"
          title="Direct WhatsApp Chat (+91 63598 35322)"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs font-bold tracking-wide">
            WhatsApp Sales
          </span>
        </a>
      </div>

      {/* 6. Mobile Floating Scroll-to-Top (Safely elevated above mobile bottom dock) */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-18 right-4 z-40 md:hidden p-2.5 rounded-full bg-white text-[#062A52] shadow-xl border border-slate-200 active:scale-95 transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* 7. Mobile Docked Quick-Action Bar (Visible when scrolled or on subpages) */}
      {(isScrolled || currentRoute !== 'home') && (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
          <a
            href="tel:+916359835322"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-slate-100 active:bg-slate-200 text-slate-800 rounded-none text-[11px] font-bold uppercase tracking-wider"
          >
            <Phone className="w-3.5 h-3.5 text-[#0756A8]" />
            <span>Call</span>
          </a>

          <a
            href="https://wa.me/916359835322?text=Hello%20Apex%20Carbon%20Industries,%20I%20would%20like%20to%20inquire%20about%20your%20carbon%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-emerald-600 active:bg-emerald-700 text-white rounded-none text-[11px] font-bold uppercase tracking-wider shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={() => handleOpenQuoteModal()}
            className="flex-1 flex items-center justify-center gap-1 py-2 px-2 bg-[#0756A8] active:bg-[#062A52] text-white rounded-none text-[11px] font-bold uppercase tracking-wider shadow-xs"
          >
            <span>Get Quote</span>
          </button>
        </div>
      )}
    </div>
  );
}

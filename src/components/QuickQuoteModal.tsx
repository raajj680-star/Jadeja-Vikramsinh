import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react';

interface QuickQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProductSlug?: string;
}

export const QuickQuoteModal: React.FC<QuickQuoteModalProps> = ({
  isOpen,
  onClose,
  defaultProductSlug,
}) => {
  const selectedProduct =
    PRODUCTS.find((p) => p.slug === defaultProductSlug)?.name || PRODUCTS[0].name;

  const [product, setProduct] = useState(selectedProduct);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState('1 MT');
  const [destination, setDestination] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const handleWhatsApp = () => {
    const text = `*Quick Quote Request - Apex Carbon Industries*\n*Name:* ${name || 'Buyer'}\n*Company:* ${company || 'N/A'}\n*Phone:* ${phone}\n*Product:* ${product}\n*Quantity:* ${quantity}\n*Destination:* ${destination || 'India / Export'}`;
    window.open(`https://wa.me/916359835322?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-gray-300 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#062A52] text-white p-4 sm:p-6 relative border-b-2 border-[#D6A62C] flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-1.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-4 h-[1px] bg-[#D6A62C]" />
            <span className="text-[10px] font-bold text-[#D6A62C] uppercase tracking-[0.2em]">
              B2B Commercial Desk
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight pr-6">
            Request Product Quotation
          </h3>
          <p className="text-[11px] sm:text-xs text-gray-300 mt-1 uppercase tracking-wider">
            Direct pricing from our Nani Virani, Kachchh manufacturing facility
          </p>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#062A52] uppercase tracking-wide">Quotation Request Received</h4>
              <p className="text-xs text-gray-600">
                Our plant logistics team is generating your formal commercial estimate for{' '}
                <strong className="text-[#0756A8]">{product}</strong>.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-none cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send On WhatsApp for 10-min Response</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2 bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider rounded-none cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                  Product
                </label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 text-xs bg-white focus:border-[#0756A8] outline-none font-medium"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} {p.price ? `(${p.price})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 text-xs focus:border-[#0756A8] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Company *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Company name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 text-xs focus:border-[#0756A8] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 63598 35322"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 text-xs focus:border-[#0756A8] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Quantity *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 MT"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 text-xs focus:border-[#0756A8] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                  Destination Port / City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ahmedabad, Mumbai, or Mundra FOB"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 text-xs focus:border-[#0756A8] outline-none"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-[#0756A8] hover:bg-[#062A52] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-none"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-[#D6A62C]" />
                      <span>Get Instant Quote</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer rounded-none"
                  title="WhatsApp Direct"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

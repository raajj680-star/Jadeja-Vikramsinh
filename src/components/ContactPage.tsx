import React, { useState } from 'react';
import { motion } from 'motion/react';
import { InquiryFormData } from '../types';
import { PRODUCTS } from '../data/products';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  FileCheck,
  Navigation,
  ExternalLink,
  Factory,
  ShieldCheck,
  Scale,
  Anchor,
  Truck,
  Flame,
} from 'lucide-react';

interface ContactPageProps {
  initialProductSlug?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialProductSlug }) => {
  const defaultProduct = PRODUCTS.find((p) => p.slug === initialProductSlug)?.name || PRODUCTS[0].name;

  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: defaultProduct,
    quantity: '5 MT (Metric Tons)',
    destination: 'Domestic / Export',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleWhatsAppDirect = () => {
    const text = `*B2B Inquiry for Apex Carbon Industries*\n\n*Name:* ${formData.name || 'B2B Client'}\n*Company:* ${formData.company || 'Industrial Buyer'}\n*Phone:* ${formData.phone || 'N/A'}\n*Product:* ${formData.product}\n*Quantity:* ${formData.quantity}\n*Destination:* ${formData.destination}\n*Message:* ${formData.message || 'Please provide quotation and specifications.'}`;
    window.open(`https://wa.me/916359835322?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Google Maps navigation link
  const googleMapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=49JM%2B2V%2C+Virani+-+Nabhoi%2C+Kachchh%2C+Gujarat+370445%2C+India";
  const googleMapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=49JM%2B2V%2C+Virani+-+Nabhoi%2C+Kachchh%2C+Gujarat+370445";

  return (
    <div className="w-full bg-white text-[#0B1118] pt-20 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-3.5"
          >
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#0756A8]">
              Direct Manufacturer Supply • Gujarat & Global Ports
            </span>
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-[#062A52] tracking-tight uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Commercial Inquiry & <span className="text-[#D6A62C]">Factory Quotation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-xs sm:text-sm text-gray-500 font-semibold uppercase tracking-wider"
          >
            Direct plant pricing • Custom mesh formulations • Prompt pan-India dispatch
          </motion.p>
        </div>

        {/* Quick Action Contact Strip - 4 Columns */}
        <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="p-5 bg-white border border-gray-200 hover:border-[#0756A8] transition-all flex items-start gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 bg-[#0756A8]/10 flex items-center justify-center text-[#0756A8] flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Direct Phone</span>
              <a
                href="tel:+916359835322"
                className="text-sm sm:text-base font-extrabold text-[#062A52] hover:text-[#0756A8] transition-colors mt-0.5 block truncate"
              >
                +91 63598 35322
              </a>
              <a
                href="tel:+916359835322"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0756A8] mt-1.5 uppercase tracking-wider"
              >
                <span>Call Plant Office →</span>
              </a>
            </div>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="p-5 bg-emerald-50/50 border border-emerald-200 hover:border-emerald-500 transition-all flex items-start gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">Instant WhatsApp</span>
              <div className="text-sm sm:text-base font-extrabold text-gray-900 mt-0.5 truncate">+91 63598 35322</div>
              <a
                href="https://wa.me/916359835322"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-900 mt-1.5 uppercase tracking-wider"
              >
                <span>Chat with Sales →</span>
              </a>
            </div>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="p-5 bg-blue-50/40 border border-blue-200 hover:border-[#0756A8] transition-all flex items-start gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 bg-[#062A52] text-white flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-[#D6A62C]" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold text-[#062A52] uppercase tracking-widest block">Official Email</span>
              <a
                href="mailto:apexcarbonindustries@gmail.com"
                className="text-xs sm:text-[13px] font-extrabold text-[#062A52] hover:text-[#0756A8] transition-colors mt-0.5 block break-all"
                title="apexcarbonindustries@gmail.com"
              >
                apexcarbonindustries@gmail.com
              </a>
              <a
                href="mailto:apexcarbonindustries@gmail.com"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0756A8] mt-1.5 uppercase tracking-wider"
              >
                <span>Send Direct Email →</span>
              </a>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="p-5 bg-white border border-gray-200 hover:border-[#0756A8] transition-all flex items-start gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 bg-[#D6A62C]/15 flex items-center justify-center text-[#D6A62C] flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Plant Location</span>
              <div className="text-xs font-bold text-[#062A52] uppercase tracking-wider mt-0.5">
                Apex Carbon Industries
              </div>
              <div className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                49JM+2V, Virani – Nabhoi, Kachchh, Gujarat – 370445
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Factory Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white border border-gray-200 shadow-md p-6 sm:p-10 mb-12"
        >
          <div className="border-b border-gray-100 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#062A52] uppercase tracking-tight">
                Request a Factory Quote
              </h2>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">
                Direct B2B Pricing, Technical Specifications & Bulk Dispatch Verification
              </p>
            </div>
            <span className="self-start sm:self-auto text-[10px] font-bold text-[#0756A8] bg-[#0756A8]/10 border border-[#0756A8]/20 px-3 py-1 uppercase tracking-wider rounded">
              Direct Manufacturer Response
            </span>
          </div>

          {isSubmitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#062A52] uppercase tracking-wide">Inquiry Submitted Successfully</h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <span className="font-bold text-[#062A52]">{formData.name}</span>. Our sales department is preparing your technical quotation for{' '}
                <span className="font-bold text-[#0756A8]">{formData.product}</span>.
              </p>
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleWhatsAppDirect}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer shadow-md rounded-none"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send details on WhatsApp</span>
                </button>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase tracking-widest cursor-pointer rounded-none"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Patel"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gujarat Chemicals Ltd."
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="procurement@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Product Required *
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs bg-white transition-all outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Estimated Order Quantity *
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs bg-white transition-all outline-none"
                  >
                    <option value="Trial / 1 MT Sample Lot">Trial / 1 MT Sample Lot</option>
                    <option value="5 MT (Metric Tons)">5 MT (Metric Tons)</option>
                    <option value="10 - 20 MT (Full Truck Load)">10 - 20 MT (Full Truck Load)</option>
                    <option value="25 - 50 MT (Multi-Truck / FCL Container)">25 - 50 MT (Multi-Truck / FCL Container)</option>
                    <option value="100+ MT (Annual B2B Supply Contract)">100+ MT (Annual B2B Supply Contract)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                    Delivery Destination / Port *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmedabad, Mumbai, Kandla Port, or Export Country"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#062A52] uppercase tracking-widest mb-1">
                  Technical Specifications / Custom Inquiries
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail required mesh size, iodine value (e.g. 800-1100 mg/g), packaging (25kg PP bags, 500kg jumbo bags, pallets), or specific application..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 focus:border-[#0756A8] text-xs transition-all outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full sm:w-auto px-8 py-3 bg-[#062A52] hover:bg-[#0756A8] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md rounded-none disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 text-[#D6A62C]" />
                  <span>{isSending ? 'Transmitting...' : 'Submit Official RFQ'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp RFQ</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>

        {/* FULL-WIDTH SECTION: Interactive Google Map Showcase & Strategic Logistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8 mb-12"
        >
          {/* Full-Width Interactive Google Map Showcase */}
          <div className="bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl overflow-hidden shadow-md">
            {/* Map Header Bar */}
            <div className="p-4 sm:p-5 bg-[#062A52] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D6A62C]/30">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#D6A62C]" />
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-widest text-white">
                    Find Us on Google Map
                  </h3>
                  <span className="text-xs text-[#D6A62C] font-semibold tracking-wider uppercase block">
                    Manufacturing Facility, Weighbridge & Dispatch Gate
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#0756A8] hover:bg-[#062A52] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all shadow-sm rounded cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#D6A62C]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all rounded"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#D6A62C]" />
                  <span>Open Full Map</span>
                </a>
              </div>
            </div>

            {/* Wide Embedded Interactive Map (Height 400px - 450px) */}
            <div className="relative w-full h-80 sm:h-96 md:h-[420px] bg-gray-100 border-b border-[#E5DFD5]">
              <iframe
                title="Apex Carbon Industries Location Map"
                src="https://maps.google.com/maps?q=49JM%2B2V%2C%20Virani%20%E2%80%93%20Nabhoi%2C%20Kachchh%2C%20Gujarat%20370445%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            {/* Address & Fast Location Navigation Footer */}
            <div className="p-5 bg-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0756A8]/10 text-[#0756A8] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#0756A8]/20">
                  <MapPin className="w-5 h-5 text-[#D6A62C]" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#062A52] uppercase tracking-wider">
                    Apex Carbon Industries — Plant & Dispatch Facility
                  </h4>
                  <p className="text-xs text-gray-700 font-medium leading-relaxed mt-0.5">
                    49JM+2V, Virani – Nabhoi, Kachchh, Gujarat – 370445, India
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-gray-200 rounded text-xs text-gray-700 font-mono">
                  <span className="text-gray-400 font-sans text-[11px] uppercase font-bold">Plus Code:</span>
                  <strong className="text-[#062A52]">49JM+2V Virani, Gujarat</strong>
                </div>

                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-[#0756A8] hover:bg-[#062A52] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all shadow-sm rounded"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#D6A62C]" />
                  <span>Navigate to Plant</span>
                </a>
              </div>
            </div>
          </div>

          {/* Full-Width Strategic Logistics Corridors Card */}
          <div className="p-6 bg-slate-50 border border-gray-200 rounded-xl space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-3">
              <span className="text-sm font-bold text-[#062A52] uppercase tracking-wider flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#0756A8]" />
                Pan-India Highway Logistics & Global Maritime Corridors
              </span>
              <span className="self-start sm:self-auto text-[10px] font-bold text-emerald-800 bg-emerald-100 px-3 py-1 uppercase tracking-wider rounded">
                Daily Domestic & Export Dispatches
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-600">
              <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
                <div className="font-bold text-[#062A52] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Anchor className="w-4 h-4 text-[#0756A8]" />
                  Mundra & Kandla Ports
                </div>
                <p className="leading-relaxed">
                  Located within 65 km of Mundra Port and 85 km of Kandla Port, facilitating the fastest FOB / CIF containerized vessel loading for overseas clients.
                </p>
              </div>

              <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
                <div className="font-bold text-[#062A52] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#0756A8]" />
                  NH 8A Road Connectivity
                </div>
                <p className="leading-relaxed">
                  Direct arterial link to National Highway 8A with reliable express transport for Full Truck Load (FTL) and Part Truck Load (PTL) pan-India shipments.
                </p>
              </div>

              <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
                <div className="font-bold text-[#062A52] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#0756A8]" />
                  Packaging & Weighment
                </div>
                <p className="leading-relaxed">
                  Bulk packaging in 25kg / 50kg HDPE laminated bags, 500kg / 1000kg Jumbo bags with tamper-proof sealing and computerized weight slips.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

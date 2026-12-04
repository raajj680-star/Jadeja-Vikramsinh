import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sprout, Handshake, ArrowRight, MessageCircle, Phone, Mail, Award, CheckCircle2, Factory } from 'lucide-react';
import founderImg from '../assets/images/founder_user_photo.png';

interface FounderPageProps {
  onExploreProducts?: () => void;
  onOpenQuoteModal?: () => void;
}

export const FounderPage: React.FC<FounderPageProps> = ({
  onExploreProducts,
  onOpenQuoteModal,
}) => {
  const leadershipHighlights = [
    {
      title: 'Quality First',
      description:
        'Uncompromising material selection, standardized carbonization, and meticulous batch-by-batch testing for adsorption and thermal efficacy.',
      icon: Shield,
      accent: '#D6A62C', // Gold accent
    },
    {
      title: 'Sustainable Growth',
      description:
        'Responsible hardwood and biomass sourcing, high-yield energy conservation, and environmentally conscious manufacturing in Gujarat.',
      icon: Sprout,
      accent: '#D6A62C', // Gold accent
    },
    {
      title: 'Long-Term Partnerships',
      description:
        'Transparent commercial engagement, dependable plant logistics, and dedicated account management for industrial clients nationwide.',
      icon: Handshake,
      accent: '#D6A62C', // Gold accent
    },
  ];

  return (
    <div className="w-full bg-[#F5F5FA] text-[#1A1A1A] pt-20 pb-12 sm:pb-16 overflow-hidden">
      {/* 1. Page Header Section */}
      <section
        style={{ paddingTop: '47px' }}
        className="relative pb-6 sm:pb-8 bg-white text-[#1A1A1A] border-b border-[#E5DFD5]"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#062A52_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-2"
          >
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#D6A62C]">
              Apex Carbon Industries Leadership
            </span>
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-[#062A52] tracking-tight uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Meet Our <span className="text-[#D6A62C]">Founder</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1.5 text-xs sm:text-sm text-[#101641] font-semibold tracking-wider uppercase max-w-2xl mx-auto"
          >
            Leadership Behind Apex Carbon Industries
          </motion.p>
        </div>
      </section>

      {/* 2. Main Executive Two-Column Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          
          {/* LEFT COLUMN: Founder Professional Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Portrait Frame Container */}
            <div className="relative group">
              {/* Decorative Subtle Shadow & Background Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D6A62C]/30 to-[#B8735A]/20 rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition duration-500" />

              {/* Main Card */}
              <div className="relative bg-[#1A1A1A] rounded-lg p-2.5 sm:p-3 border border-[#D6A62C]/60 shadow-xl overflow-hidden">
                {/* Photo Element */}
                <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-md overflow-hidden bg-[#121212]">
                  <motion.img
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    src={founderImg}
                    alt="Vikramsinh Jadeja - Founder & Founding Director - Apex Carbon Industries"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes('founder_user_photo.png')) {
                        target.src = '/images/founder_user_photo.png';
                      }
                    }}
                  />
                  
                  {/* Subtle Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Corner Accent Pins */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#D6A62C] pointer-events-none" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#D6A62C] pointer-events-none" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#D6A62C] pointer-events-none" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#D6A62C] pointer-events-none" />
                </div>

                {/* Bottom Card Identity Strip */}
                <div className="pt-3 pb-2 px-2 text-center bg-[#283243] rounded-b-md text-[#2D4B5C]">
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#D6A62C] block">
                    Vikramsinh Jadeja
                  </span>
                  <p className="text-xs text-gray-300 mt-0.5">
                    Nani Virani Facility, Kachchh, Gujarat
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact & Direct Connect Card */}
            <div className="bg-white border border-[#E5DFD5] rounded-lg p-4 sm:p-5 shadow-sm space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#062A52] flex items-center gap-2">
                <Factory className="w-4 h-4 text-[#D6A62C]" />
                <span>Plant Operations & Leadership Desk</span>
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Direct leadership oversight across raw material carbonization, steam activation, and bulk industrial logistics.
              </p>
              <div className="pt-2 border-t border-gray-100 flex flex-col gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="tel:+916359835322"
                    className="flex items-center gap-1.5 font-semibold text-[#1A1A1A] hover:text-[#0756A8] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D6A62C]" />
                    <span>+91 63598 35322</span>
                  </a>
                  <span className="text-gray-300">•</span>
                  <a
                    href="https://wa.me/916359835322"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
                <a
                  href="mailto:apexcarbonindustries@gmail.com"
                  className="flex items-center gap-1.5 font-semibold text-[#062A52] hover:text-[#0756A8] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0756A8]" />
                  <span>apexcarbonindustries@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Executive Bio, Vision & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 sm:space-y-6"
          >
            {/* Header & Designation */}
            <div className="border-b border-gray-200 pb-4 sm:pb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FEFEFE] border border-[#D6A62C]/40 text-[#D6A62C] text-[11px] font-bold uppercase tracking-widest mb-2.5">
                <Award className="w-3.5 h-3.5 text-[#D6A62C]" />
                <span>Founder & Founding Director</span>
              </div>

              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#062A52] tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Vikramsinh Jadeja
              </h2>

              <p className="text-sm sm:text-base font-semibold text-[#D6A62C] mt-1 tracking-wide">
                Founder & Founding Director of Apex Carbon Industries
              </p>
            </div>

            {/* Professional Biography Section */}
            <div className="space-y-3 sm:space-y-3.5 text-sm sm:text-[15px] text-gray-700 leading-relaxed">
              <p>
                As the Founding Director of <strong className="text-[#062A52]">Apex Carbon Industries</strong>, Vikramsinh Jadeja is dedicated to establishing Gujarat as a premier hub for high-grade activated carbon powder, dense hardwood charcoal, and seasoned industrial biomass fuels.
              </p>
              <p>
                Under guided operational discipline, Apex Carbon Industries has expanded from specialized regional supply to a dependable pan-India B2B partner. By prioritizing direct quality control at the Nani Virani manufacturing plant, we ensure every consignment complies with exacting particle size, adsorption kinetics, and fixed-carbon parameters demanded by water treatment, chemical processing, and metallurgical industries.
              </p>
              <p>
                Our operational philosophy is grounded in transparent commercial relationships, consistent material availability, and prompt multi-modal dispatch via nearby national transport corridors and Gujarat’s premier maritime ports.
              </p>
            </div>

            {/* Highlighted Section: Founder's Vision */}
            <div className="bg-[#1A1A1A] text-white p-5 sm:p-6 rounded-lg border-l-4 border-[#D6A62C] shadow-md relative overflow-hidden">
              <div className="absolute right-4 top-4 text-[#D6A62C]/10 select-none pointer-events-none text-7xl font-serif leading-none">
                “
              </div>
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-2 h-2 bg-[#D6A62C] rounded-full" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6A62C]">
                  Founder’s Vision
                </h3>
              </div>
              <blockquote className="text-sm sm:text-[14.5px] text-gray-200 leading-relaxed font-medium italic relative z-10">
                “Our mission is simple yet unyielding: to produce clean, high-performance carbon materials through sustainable processing, uncompromised quality testing, and enduring trust. We treat every industrial order as a foundational partnership, ensuring that our clients receive the exact specifications, reliability, and technical support they need to keep their operations thriving.”
              </blockquote>
              <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="font-semibold text-white">Apex Carbon Industries</span>
                <span className="text-[#D6A62C] uppercase tracking-wider text-[11px] font-bold">Vikramsinh Jadeja</span>
              </div>
            </div>

            {/* 3 Leadership Highlights */}
            <div className="space-y-2.5 pt-1">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-3">
                Core Leadership Principles
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {leadershipHighlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -3 }}
                      className="bg-white border border-[#E5DFD5] hover:border-[#D6A62C] p-3.5 sm:p-4 rounded-lg shadow-sm transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div
                          className="w-7 h-7 rounded flex items-center justify-center mb-2.5"
                          style={{ backgroundColor: `${item.accent}15`, color: item.accent }}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#062A52] mb-1">
                          {item.title}
                        </h4>
                        <p className="text-[11.5px] text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center gap-1 text-[10px] font-bold text-[#D6A62C] uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3 text-[#D6A62C]" />
                        <span>Committed</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Actions / CTA Buttons */}
            <div className="pt-4 sm:pt-5 border-t border-gray-200 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onOpenQuoteModal}
                className="py-3 px-6 bg-[#062A52] hover:bg-[#08386e] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition-all cursor-pointer rounded-none"
              >
                <span>Request Plant Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {onExploreProducts && (
                <button
                  onClick={onExploreProducts}
                  className="py-3 px-6 bg-white hover:bg-[#F4F0E6] text-[#062A52] font-bold text-xs uppercase tracking-widest flex items-center gap-2 border border-gray-300 transition-all cursor-pointer rounded-none"
                >
                  <span>Explore Carbon Portfolio</span>
                </button>
              )}
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
};

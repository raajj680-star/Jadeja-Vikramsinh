import React from 'react';
import { motion } from 'motion/react';
import { COMPANY_STATS, companyPlantImg, heroFacilityImg } from '../data/products';
import facilityInteriorImg from '../assets/images/mrs1122.png';
import { ArrowRight, Shield, Factory, Anchor, Award, CheckCircle2 } from 'lucide-react';

interface CompanyPageProps {
  onExploreProducts: () => void;
  onOpenQuoteModal: () => void;
}

export const CompanyPage: React.FC<CompanyPageProps> = ({
  onExploreProducts,
  onOpenQuoteModal,
}) => {
  return (
    <div className="w-full bg-white text-[#0B1118] pt-16 sm:pt-20">
      {/* 1. Cinematic Company Hero Section */}
      <section className="relative w-full h-[75vh] min-h-[520px] bg-[#0B1118] overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={companyPlantImg}
            alt="Apex Carbon Industries Manufacturing Facility in Gujarat"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.includes('company_plant_chatgpt.png')) {
                target.src = '/images/company_plant_chatgpt.png';
              }
            }}
            className="w-full h-full object-cover object-center brightness-95 contrast-110 opacity-60"
          />
        </div>

        {/* Deep Apex Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#062A52]/90 via-[#062A52]/50 to-[#0B1118]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1118]/60 via-transparent to-[#0B1118]/60" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#D6A62C]">
              Industrial Manufacturing Facility • Nani Virani, Kachchh, Gujarat
            </span>
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-[36px] lg:text-[40px] font-extrabold uppercase tracking-tight leading-[1.15]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Built on Experience.<br />
            <span className="text-[#D6A62C]">
              Driven by Quality.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-sm sm:text-base md:text-lg text-gray-300 font-normal max-w-3xl mx-auto leading-relaxed"
          >
            Manufacturing activated carbon, wood charcoal and industrial firewood with a focus on consistency, quality and reliable supply
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreProducts}
              className="px-8 py-3.5 bg-[#0756A8] hover:bg-[#062A52] text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer inline-flex items-center gap-3 rounded-none shadow-md"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4 text-[#D6A62C]" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenQuoteModal}
              className="px-8 py-3.5 bg-white text-[#062A52] hover:bg-[#D6A62C] hover:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer rounded-none shadow-md"
            >
              Request Plant Quotation
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 2. Floating Statistics Panel */}
      <div className="relative -mt-12 z-20 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white border border-gray-200 shadow-xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gray-100"
        >
          {COMPANY_STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center pt-3 sm:pt-0 px-2 first:pt-0"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#062A52] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-[#0756A8] uppercase tracking-widest mt-1">
                {stat.label}
              </div>
              {stat.detail && (
                <div className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">{stat.detail}</div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 3. Company Story Section ("From Carbon to Confidence") */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content (Slide from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-[1px] bg-[#D6A62C]" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#0756A8]">
                Gujarat Manufacturing Heritage
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-[#062A52] tracking-tight uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              From Carbon to Confidence.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Located in Nani Virani, Kachchh, Gujarat, Apex Carbon Industries has evolved into a dedicated industrial producer of specialized carbon materials. We cater directly to the chemical, pharmaceutical, metallurgical, boiler, and environmental purification industries across India and global export markets.
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Our manufacturing processes guarantee uniform particle distribution, high fixed carbon content, and optimal internal surface chemistry. By controlling the raw material seasoning, kiln carbonization, and steam activation under strict parameters, we deliver batch-after-batch consistency.
            </p>

            {/* Strategic Advantage Pillars */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-gray-200 flex items-start gap-3 hover:border-[#0756A8] transition-colors">
                <Anchor className="w-5 h-5 text-[#0756A8] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#062A52] uppercase tracking-wider">Port Proximity</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Direct access to Kandla & Mundra international seaports for rapid container export.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-gray-200 flex items-start gap-3 hover:border-[#D6A62C] transition-colors">
                <Award className="w-5 h-5 text-[#D6A62C] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#062A52] uppercase tracking-wider">B2B Reliability</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Guaranteed industrial contract supply and flexible bulk truckload logistics.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Large Manufacturing Image (Slide from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-gray-200 shadow-2xl bg-[#0B1118]">
              <img
                src={facilityInteriorImg}
                alt="Apex Carbon Industries Manufacturing Facility Interior & Activation Unit"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('mrs1122')) {
                    target.src = '/images/mrs1122.png';
                  }
                }}
                className="w-full h-full object-cover brightness-95 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062A52]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs border border-gray-100 text-[#062A52] text-xs font-medium">
                <span className="font-bold text-[#0756A8] uppercase tracking-wider block mb-0.5">Advanced Processing Facility:</span>
                High-temperature steam activation, cyclone classification & batch storage units.
              </div>
            </div>
            {/* Gold Corner Accent */}
            <div className="absolute -bottom-2 -right-2 w-10 h-10 border-b-2 border-r-2 border-[#D6A62C] pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* 4. Core Values Section */}
      <section className="bg-slate-50/70 py-20 px-4 sm:px-6 lg:px-8 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-6 h-[1px] bg-[#D6A62C]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0756A8]">Our Foundation</span>
              <div className="w-6 h-[1px] bg-[#D6A62C]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#062A52] uppercase tracking-tight">
              Our Core Commitments
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2 uppercase tracking-wider">
              The foundational principles guiding every ton of carbon delivered
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="p-6 bg-white border border-gray-200 shadow-sm hover:border-[#0756A8] transition-all duration-300"
            >
              <div className="w-10 h-10 bg-[#0756A8]/10 flex items-center justify-center text-[#0756A8] mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-[#062A52] uppercase tracking-wide">Standardized Purity</h4>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Tested parameters for iodine number, CTC activity, ash composition, and fixed carbon to match your precise application engineering.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="p-6 bg-white border border-gray-200 shadow-sm hover:border-[#D6A62C] transition-all duration-300"
            >
              <div className="w-10 h-10 bg-[#D6A62C]/15 flex items-center justify-center text-[#D6A62C] mb-4">
                <Factory className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-[#062A52] uppercase tracking-wide">Sustained Capacity</h4>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Continuous production capabilities with extensive raw material reserves to prevent seasonal supply disruptions for plant boilers and filters.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="p-6 bg-white border border-gray-200 shadow-sm hover:border-[#062A52] transition-all duration-300"
            >
              <div className="w-10 h-10 bg-[#062A52]/10 flex items-center justify-center text-[#062A52] mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-[#062A52] uppercase tracking-wide">Transparent Trade</h4>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Honest pricing, verified weighbridge slips, tamper-proof moisture-resistant packing, and round-the-clock dispatch coordination.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

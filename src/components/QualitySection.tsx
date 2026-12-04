import React from 'react';
import { motion } from 'motion/react';
import { QUALITY_PILLARS, carbonMicroImg } from '../data/products';
import { ShieldCheck, Layers, Truck, Handshake } from 'lucide-react';

interface QualitySectionProps {
  onOpenQuoteModal: () => void;
}

export const QualitySection: React.FC<QualitySectionProps> = ({ onOpenQuoteModal }) => {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#D6A62C]" />,
    Layers: <Layers className="w-5 h-5 text-[#D6A62C]" />,
    Truck: <Truck className="w-5 h-5 text-[#D6A62C]" />,
    Handshake: <Handshake className="w-5 h-5 text-[#D6A62C]" />,
  };

  return (
    <section
      id="quality-section"
      className="relative bg-[#062A52] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-[#0756A8]/40"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-3.5"
          >
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#D6A62C]">
              Industrial Standards & Quality Assurance
            </span>
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-white tracking-tight uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Quality is not a claim.{' '}
            <span className="text-[#D6A62C]">
              It is a process.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-xs sm:text-sm text-gray-300 font-semibold tracking-wider uppercase"
          >
            Engineered precision from raw feedstock to microscopic carbon activation
          </motion.p>
        </div>

        {/* Two-Column Grid: Macro Visual (Slide from Left) & 4 Pillars (Slide from Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Quality Visual: Macro Texture (Slide in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square overflow-hidden border border-white/20 bg-[#0B1118] shadow-2xl">
              <motion.div
                className="w-full h-full"
                animate={{
                  scale: [1, 1.06, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              >
                <img
                  src={carbonMicroImg}
                  alt="Apex Activated Carbon Microstructure Inspection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                />
              </motion.div>
              {/* Clean Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#062A52] via-transparent to-transparent opacity-80" />

              {/* In-image Caption */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#062A52]/90 border border-white/10 text-xs">
                <div className="flex items-center gap-2 text-[#D6A62C] font-bold uppercase tracking-widest mb-1 text-[11px]">
                  <div className="w-1.5 h-1.5 bg-[#D6A62C]" />
                  <span>Microscopic Pore Activation</span>
                </div>
                <p className="text-gray-300 text-[11px] leading-relaxed">
                  Surface area testing & iodine verification prior to container loading and B2B dispatch.
                </p>
              </div>
            </div>

            {/* Clean Gold Corner Accent Framing */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#D6A62C] pointer-events-none" />
          </motion.div>

          {/* 4 Core Pillars (Slide in from Right / Stagger) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {QUALITY_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className="p-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D6A62C]/60 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-3 text-[#062A52] border border-[#D6A62C]"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  {iconMap[pillar.iconName] || <ShieldCheck className="w-5 h-5 text-[#062A52]" />}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#D6A62C] transition-colors uppercase tracking-wide">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}

            <div className="sm:col-span-2 pt-2">
              <div className="p-5 bg-[#0B1118] border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Need a Certificate of Analysis (COA)?
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Lab test reports verified for every commercial grade shipment.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenQuoteModal}
                  className="px-6 py-2.5 bg-[#D6A62C] hover:bg-white text-[#062A52] font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer rounded-none"
                >
                  Request Technical Spec
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ArrowRight } from 'lucide-react';

interface ProductSectionProps {
  onSelectProduct: (product: Product) => void;
  onOpenQuoteModal: (productSlug?: string) => void;
  containerStyle?: React.CSSProperties;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  onSelectProduct,
  onOpenQuoteModal,
  containerStyle,
}) => {
  return (
    <section
      id="products-section"
      className="relative bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto" style={containerStyle}>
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
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#0756A8]">
              Industrial Portfolio • Direct Factory Supply
            </span>
            <div className="w-8 h-[1px] bg-[#D6A62C]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-extrabold text-[#062A52] tracking-tight uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our Premium Products
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-xs sm:text-sm text-gray-500 font-semibold tracking-wider uppercase"
          >
            High Quality Carbon • Engineered for Industrial Excellence
          </motion.p>
        </div>

        {/* 3-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCTS.map((product, index) => {
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col bg-white hover:bg-slate-50/50 border border-gray-200 hover:border-[#0756A8] transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1118]">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

                  {/* Confirmed Price Badge */}
                  {product.price ? (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-white text-[#062A52] font-bold text-xs tracking-wider uppercase border border-gray-200 shadow-sm">
                      {product.price}
                    </div>
                  ) : (
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-white text-[#D6A62C] font-bold text-[10px] uppercase tracking-widest border border-gray-200 shadow-sm">
                      Custom Grade
                    </div>
                  )}

                  {/* Product Serial Number */}
                  <div className="absolute bottom-3 left-3 text-white/80 text-[10px] font-mono tracking-widest uppercase font-bold">
                    0{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#062A52] group-hover:text-[#0756A8] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0756A8] group-hover:text-[#062A52] uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D6A62C] transform transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenQuoteModal(product.slug);
                      }}
                      className="text-[11px] font-bold text-gray-400 hover:text-[#0756A8] uppercase tracking-wider cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>

                {/* Clean Gold Accent Line */}
                <div className="h-[2px] w-0 group-hover:w-full bg-[#D6A62C] transition-all duration-300 ease-out" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

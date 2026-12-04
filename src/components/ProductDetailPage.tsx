import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Package,
  Phone,
  MessageCircle,
  FileText,
  Truck,
  ShieldCheck,
} from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (p: Product) => void;
  onOpenQuoteModal: (productSlug?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onSelectProduct,
  onOpenQuoteModal,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(product.image);

  React.useEffect(() => {
    setSelectedImage(product.image);
  }, [product.image]);

  // Gallery items for this product
  const galleryImages = [
    { src: product.image, label: 'Main Product Studio' },
    ...(product.macroImage ? [{ src: product.macroImage, label: 'Macro Texture Inspection' }] : []),
  ];

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="w-full bg-white text-[#0B1118] pt-20 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb & Back */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100"
        >
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0756A8] hover:text-[#062A52] uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#D6A62C]" />
            <span>Back to All Products</span>
          </button>

          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
            Category: <span className="text-[#062A52] font-bold">Apex Carbon Portfolio</span>
          </div>
        </motion.div>

        {/* Main Product Two-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Visual Gallery (Slide from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Main Stage Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#0B1118] border border-gray-200 shadow-xl">
              <img
                src={selectedImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/60 via-transparent to-transparent pointer-events-none" />

              {/* Price badge if confirmed */}
              {product.price && (
                <div
                  className="absolute top-4 right-4 px-4 py-1.5 bg-white border border-gray-200 text-[#062A52] font-extrabold text-xs uppercase tracking-widest shadow-md"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  {product.price}
                </div>
              )}

              <div className="absolute bottom-4 left-4 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#062A52]/90 border border-white/10">
                Gujarat Facility Batch Certified
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-3">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img.src)}
                    className={`relative w-24 h-20 overflow-hidden border transition-all cursor-pointer ${
                      selectedImage === img.src
                        ? 'border-[#0756A8] ring-2 ring-[#0756A8]/40 shadow-sm'
                        : 'border-gray-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Quality Certifications Strip */}
            <div className="p-4 bg-slate-50 border border-gray-200 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2">
                <ShieldCheck className="w-4 h-4 text-[#0756A8] mx-auto mb-1" />
                <span className="font-bold text-[#062A52] block uppercase tracking-wider text-[11px]">Verified Purity</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">Laboratory Tested</span>
              </div>
              <div className="p-2 border-x border-gray-200">
                <Truck className="w-4 h-4 text-[#D6A62C] mx-auto mb-1" />
                <span className="font-bold text-[#062A52] block uppercase tracking-wider text-[11px]">Bulk Logistics</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">Pan-India & Export</span>
              </div>
              <div className="p-2">
                <Package className="w-4 h-4 text-[#0756A8] mx-auto mb-1" />
                <span className="font-bold text-[#062A52] block uppercase tracking-wider text-[11px]">Custom Packing</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">Bags / Jumbo / Loose</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Information & Actions (Slide from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-[1px] bg-[#D6A62C]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0756A8]">
                  {product.grade || 'Industrial Grade Carbon'}
                </span>
              </div>

              <h1
                className="text-2xl sm:text-3xl md:text-[32px] font-extrabold text-[#062A52] tracking-tight uppercase"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {product.name}
              </h1>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D6A62C] mt-1">{product.subtitle}</p>
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{product.fullDescription}</p>

            {/* Quick Specs Table */}
            <div className="bg-[#FAF8F5] border border-[#E5DFD5] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#D6A62C]" />
                  <h4 className="font-bold text-[#062A52] uppercase tracking-widest text-xs">
                    Technical Specifications
                  </h4>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#062A52] bg-white px-2.5 py-0.5 border border-[#E5DFD5]">
                  {product.grade || 'Industrial Standard'}
                </span>
              </div>

              {product.specifications ? (
                <div className="divide-y divide-[#EDE7DC] text-xs sm:text-sm">
                  {product.specifications.map((spec, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 px-1 hover:bg-[#F3EFE8]/50 transition-colors"
                    >
                      <span className="text-gray-600 font-medium tracking-wide">
                        {spec.label}
                      </span>
                      <span className="font-bold text-[#062A52] text-right font-mono text-xs sm:text-sm">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-[#EDE7DC] text-xs sm:text-sm">
                  {product.meshSize && (
                    <div className="flex justify-between py-2 px-1">
                      <span className="text-gray-600 font-medium">Particle / Mesh Size</span>
                      <span className="font-bold text-[#062A52] text-right font-mono">{product.meshSize}</span>
                    </div>
                  )}
                  {product.carbonContent && (
                    <div className="flex justify-between py-2 px-1">
                      <span className="text-gray-600 font-medium">Fixed Carbon Content</span>
                      <span className="font-bold text-[#062A52] text-right font-mono">{product.carbonContent}</span>
                    </div>
                  )}
                  {product.moisture && (
                    <div className="flex justify-between py-2 px-1">
                      <span className="text-gray-600 font-medium">Moisture Content</span>
                      <span className="font-bold text-[#062A52] text-right font-mono">{product.moisture}</span>
                    </div>
                  )}
                  {product.minOrderQuantity && (
                    <div className="flex justify-between py-2 px-1">
                      <span className="text-gray-600 font-medium">Minimum Order Quantity (MOQ)</span>
                      <span className="font-bold text-[#0756A8] text-right font-mono">{product.minOrderQuantity}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onOpenQuoteModal(product.slug)}
                id="product-inquire-cta"
                className="w-full sm:flex-1 py-3.5 px-6 bg-[#0756A8] hover:bg-[#062A52] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md rounded-none"
              >
                <FileText className="w-4 h-4 text-[#D6A62C]" />
                <span>Request Product Inquiry</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                href={`https://wa.me/916359835322?text=Hello%20Apex%20Carbon%20Industries,%20I%20am%20inquiring%20about%20${encodeURIComponent(
                  product.name
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all rounded-none shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </motion.a>

              <a
                href="tel:+916359835322"
                className="w-full sm:w-auto p-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition-all rounded-none"
                title="Call Plant Manager (+91 63598 35322)"
              >
                <Phone className="w-4 h-4 text-[#0756A8]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Detailed Sections: Applications, Key Features, Packaging */}
        <div className="mt-16 pt-12 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Applications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 bg-white border border-gray-200 shadow-sm"
          >
            <h3 className="text-sm font-bold text-[#062A52] uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#0756A8]" />
              Industrial Applications
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              {product.applications.map((app, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Key Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 bg-white border border-gray-200 shadow-sm"
          >
            <h3 className="text-sm font-bold text-[#062A52] uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D6A62C]" />
              Performance Advantages
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              {product.keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0756A8] flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Packaging & Logistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 bg-white border border-gray-200 shadow-sm"
          >
            <h3 className="text-sm font-bold text-[#062A52] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Package className="w-4 h-4 text-[#0756A8]" />
              Packaging & Dispatch
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              {product.packaging.map((pack, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-[#D6A62C] flex-shrink-0 mt-1.5" />
                  <span>{pack}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 bg-slate-50 border border-gray-100 text-[11px] text-gray-500">
              Dispatch directly from Bhuj plant via road trailers, rail, or Kandla/Mundra ocean freight.
            </div>
          </motion.div>
        </div>

        {/* Related Products Bar */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#062A52] uppercase tracking-tight">
                Related Carbon Products
              </h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Explore our comprehensive industrial catalog</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProducts.map((rel, idx) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                onClick={() => {
                  onSelectProduct(rel);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group p-4 bg-white hover:bg-slate-50 border border-gray-200 hover:border-[#0756A8] transition-all cursor-pointer flex items-center gap-4 shadow-sm"
              >
                <div className="w-16 h-16 bg-[#0B1118] overflow-hidden flex-shrink-0">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#062A52] group-hover:text-[#0756A8] transition-colors truncate uppercase tracking-wide">
                    {rel.name}
                  </h4>
                  <p className="text-xs text-[#D6A62C] font-semibold truncate mt-0.5">{rel.price || 'Custom Grade'}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0756A8] group-hover:translate-x-1 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

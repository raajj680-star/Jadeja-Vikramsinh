import React, { useState } from 'react';
import { motion } from 'motion/react';
import hjhjhjhjImg from '../assets/images/hjhjhjhj.png';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CarbonParticleCanvas } from './CarbonParticleCanvas';

interface HeroCinematicProps {
  onExploreClick: () => void;
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({ onExploreClick }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x, y });
    }
  };

  return (
    <section
      id="hero-cinematic-section"
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[620px] md:min-h-[680px] lg:h-[720px] flex flex-col justify-between select-none overflow-hidden bg-[#1E232B]"
    >
      {/* 1. Subtle Studio Background Layer - Image Pop-Up Entrance & Interactive Pop Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center z-0">
        <motion.img
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          src={hjhjhjhjImg}
          alt="Apex Carbon Hero Background"
          className="w-full h-full min-w-full min-h-full object-cover object-center select-none transform transition-transform duration-700 ease-out"
          style={{
            filter: 'brightness(0.66) contrast(0.91) saturate(0.82)',
            transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 8}px) scale(1.02)`,
            transition: 'transform 0.5s ease-out, filter 0.5s ease-out',
          }}
          referrerPolicy="no-referrer"
        />
        {/* Subtle Dark/Neutral Overlay (18% Opacity) keeping charcoal texture & glass dish clearly visible */}
        <div className="absolute inset-0 bg-[#0F141D]/18 pointer-events-none" />
      </div>

      {/* 2. Floating Carbon Particle Effect Layer */}
      <CarbonParticleCanvas
        phase="ambient"
        mouseX={mousePos.x}
        mouseY={mousePos.y}
        className="z-10"
      />

      {/* 3. Subtle Texture Grain Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-multiply z-5"
        style={{
          backgroundImage: `radial-gradient(rgba(0,0,0,0.3) 1px, transparent 0)`,
          backgroundSize: '16px 16px',
        }}
      />

      {/* 4. Soft Depth Edge Vignette */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#0F141D]/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#0F141D]/25 to-transparent" />
      </div>

      {/* =========================================================================
          5. CENTRAL STAGE: TEXT POP-UP EFFECT (Spring-powered entrance & hover pop)
          ========================================================================= */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto px-4 sm:px-8 w-full pt-20 sm:pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: 'spring',
            damping: 20,
            stiffness: 220,
            delay: 0.12,
          }}
          className="relative z-30 text-center flex flex-col items-center max-w-3xl"
        >
          {/* Main Heading Text Pop-Up Effect */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.86, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 18,
              stiffness: 240,
              delay: 0.22,
            }}
            whileHover={{ scale: 1.025 }}
            className="text-white text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2.5 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] cursor-default transition-transform"
            style={{
              color: '#ffffff',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Apex Carbon Industries
          </motion.h1>

          {/* Subheading Tagline Text Pop-Up Effect */}
          <motion.p
            initial={{ opacity: 0, scale: 0.9, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 240,
              delay: 0.36,
            }}
            whileHover={{ scale: 1.02 }}
            className="text-[#C68A3C] text-xs sm:text-sm md:text-base font-bold tracking-[0.22em] sm:tracking-[0.26em] uppercase mb-6 flex items-center justify-center gap-2 cursor-default transition-transform"
          >
            <span className="w-4 sm:w-6 h-[1.5px] bg-[#C68A3C]" />
            <span
              style={{
                color: '#c68a3c',
              }}
              className="font-black drop-shadow-xs"
            >
              THE POWER OF PURE CARBON
            </span>
            <span className="w-4 sm:w-6 h-[1.5px] bg-[#C68A3C]" />
          </motion.p>

          {/* Button Pop-Up Entrance & Hover Pop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 18,
              stiffness: 260,
              delay: 0.5,
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.045, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreClick}
              id="hero-explore-button"
              className="group relative flex items-center justify-center gap-3 bg-[#062A52] hover:bg-[#0756A8] active:bg-[#052040] text-white px-8 sm:px-10 py-3.5 font-bold uppercase text-xs tracking-widest transition-all duration-200 shadow-md hover:shadow-2xl cursor-pointer border border-[#062A52]/20"
            >
              <span>Explore Apex Solutions</span>
              <ArrowRight className="w-4 h-4 text-[#D6A62C] group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================================================
          6. INTEGRATED BOTTOM QUICK-STAT METRICS BAR
          ========================================================================= */}
      <div className="relative w-full bg-[#FAF8F5] z-30 flex flex-col sm:flex-row items-center px-4 sm:px-12 py-3 sm:py-3.5 justify-between border-t border-[#E8E2D8] gap-3 sm:gap-4">
        <div className="grid grid-cols-3 sm:flex items-center gap-2 sm:gap-12 w-full sm:w-auto text-center sm:text-left divide-x divide-[#E8E2D8] sm:divide-x-0">
          <div className="flex flex-col px-1 sm:px-0">
            <span className="text-[9px] sm:text-[10px] text-[#C68A3C] uppercase font-bold tracking-widest mb-0.5">
              Fixed Carbon
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-[#062A52] tracking-tight">
              ≥ 75% – 85%
            </span>
          </div>

          <div className="flex flex-col px-1 sm:px-0 pl-2 sm:pl-0">
            <span className="text-[9px] sm:text-[10px] text-[#C68A3C] uppercase font-bold tracking-widest mb-0.5">
              Production Purity
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-[#062A52] tracking-tight">
              100% Organic Hardwood
            </span>
          </div>

          <div className="flex flex-col px-1 sm:px-0 pl-2 sm:pl-0">
            <span className="text-[9px] sm:text-[10px] text-[#C68A3C] uppercase font-bold tracking-widest mb-0.5">
              Thermal Yield
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-[#062A52] tracking-tight">
              7,200+ kcal/kg
            </span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Sparkles className="w-3.5 h-3.5 text-[#D6A62C]" />
          <span>Morbi, Gujarat, India • Global Export Quality</span>
        </div>
      </div>
    </section>
  );
};

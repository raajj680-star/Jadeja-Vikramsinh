import React, { useState } from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
  imageClassName?: string;
  imageStyle?: React.CSSProperties;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'auto',
  className = '',
  imageClassName = '',
  imageStyle,
  size = 'md',
}) => {
  const isLightText = variant === 'light';
  const [imgError, setImgError] = useState(false);

  // Sizing specifications
  const widthClasses = {
    sm: 'w-[180px]',
    md: 'w-[197px]',
    lg: 'w-[260px] sm:w-[290px]',
    hero: 'w-[280px] sm:w-[330px]',
  };

  const logoPath = isLightText 
    ? '/images/apex-logo-light.svg' 
    : '/images/apex-logo-light.svg';

  return (
    <div className={`company-logo-container flex items-center select-none ${className}`} id="apex-brand-logo">
      <img
        src="/ChatGPT_Image_Aug_29__2026__11_55_00_AM-removebg-preview-1.png"
        alt="Apex Carbon Industries Logo"
        className={`company-logo ${widthClasses[size]} h-auto block object-contain transition-transform duration-300 ease-out hover:scale-105 active:scale-95 ${imageClassName}`}
        style={{
          width: size === 'md' ? '197px' : size === 'lg' ? '280px' : size === 'sm' ? '180px' : '320px',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          objectFit: 'contain',
          ...imageStyle,
        }}
        onError={(e) => {
          // Fallback to local path if needed
          const target = e.currentTarget;
          if (!target.src.includes('apex-logo-light.svg')) {
            target.src = '/images/apex-logo-light.svg';
          }
        }}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};





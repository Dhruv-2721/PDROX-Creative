import React from 'react';
import pdroxLogo from '../assets/pdrox-logo.jpg';

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
  showText?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  compact = false,
  showText = true,
}) => {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        }`}
      >
        <img
          src={pdroxLogo}
          alt="PD ROX Creative monogram"
          className="logo-gold-blend h-[145%] w-[145%] max-w-none -translate-y-[8%] object-contain"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-[16px] font-semibold tracking-[0.2em] text-[#E8D5A3]">
            PD ROCKS
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.34em] text-[#99958C]">
            Creative
          </span>
        </span>
      )}
    </span>
  );
};

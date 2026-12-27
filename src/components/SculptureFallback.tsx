import React from 'react';
import pdroxLogo from '../assets/pdrox-logo.jpg';

export const SculptureFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center p-6" aria-hidden="true">
    <div className="absolute h-[260px] w-[260px] rounded-full bg-[#B88A36]/[0.16] blur-[85px]" />
    <svg
      viewBox="0 0 360 360"
      fill="none"
      className="absolute h-[92%] w-[92%] opacity-60"
    >
      <circle cx="180" cy="180" r="142" stroke="#D4AF37" strokeOpacity="0.22" strokeWidth="0.9" />
      <ellipse
        cx="180"
        cy="180"
        rx="162"
        ry="58"
        transform="rotate(-24 180 180)"
        stroke="#E8D5A3"
        strokeOpacity="0.32"
        strokeWidth="0.8"
      />
      <ellipse
        cx="180"
        cy="180"
        rx="156"
        ry="52"
        transform="rotate(32 180 180)"
        stroke="#B88A36"
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
    </svg>
    <img
      src={pdroxLogo}
      alt=""
      className="logo-gold-blend relative z-10 h-[78%] w-[78%] object-contain"
    />
  </div>
);

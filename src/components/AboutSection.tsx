import React from 'react';
import { motion } from 'framer-motion';
import { KineticHeading } from './KineticHeading';
import pdroxLogo from '../assets/pdrox-logo.jpg';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    index: 'I',
    title: 'Creative Thinking',
    text: 'Every project starts by questioning the obvious to find a concept with lasting resonance.',
  },
  {
    index: 'II',
    title: 'Modern Design',
    text: 'Editorial composition, refined typography, and sculptural contrast built for today and beyond.',
  },
  {
    index: 'III',
    title: 'Attention to Detail',
    text: 'Quiet precision across spacing, materiality, lighting, and motion elevates the entire brand.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full overflow-hidden bg-[#111111] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute -left-32 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#B88A36]/[0.1] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          {/* Left: Editorial Philosophy */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] font-medium text-[#D4AF37]">04</span>
              <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#99958C]">
                About The Studio
              </span>
            </div>

            <KineticHeading
              as="h2"
              className="font-display text-[clamp(3.1rem,7.6vw,6.8rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[{ text: 'WE DESIGN' }, { text: 'WITH PURPOSE.', gold: true }]}
            />

            <motion.p
              id="about-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.78, delay: 0.14, ease: easeEditorial }}
              className="mt-8 max-w-2xl text-lg font-light leading-[1.78] text-[#F5F2EA]/88 sm:text-xl"
            >
              PD ROCKS Creative is an independent creative studio focused on turning ideas into powerful visual identities and meaningful design experiences. We combine creative thinking, modern design, and a strong attention to detail to help brands stand out.
            </motion.p>

            {/* Studio Philosophy Pillars (Zero Fake Counts / Awards) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easeEditorial }}
              className="mt-12 grid gap-8 border-t border-[#E8D5A3]/15 pt-9 sm:grid-cols-3"
            >
              {PILLARS.map((item) => (
                <div key={item.index}>
                  <span className="font-serif text-lg italic text-[#D4AF37]">{item.index}.</span>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-[#F5F2EA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-light leading-relaxed text-[#99958C]">
                    {item.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Seamless Gold Brand Emblem & Drafting Geometry */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: easeEditorial }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative flex aspect-square w-full max-w-[410px] items-center justify-center border border-[#E8D5A3]/[0.14] bg-[#080808] p-10">
              {/* Subtle corner marks */}
              <span className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-[#D4AF37]/65" aria-hidden="true" />

              {/* Rotating dashed gold ring */}
              <motion.svg
                viewBox="0 0 360 360"
                fill="none"
                animate={{ rotate: 360 }}
                transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] opacity-55"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="164"
                  stroke="#D4AF37"
                  strokeOpacity="0.32"
                  strokeWidth="0.9"
                  strokeDasharray="4 10"
                />
                <circle cx="344" cy="180" r="3" fill="#E8D5A3" />
              </motion.svg>

              {/* Soft warm gold backlight */}
              <div
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#D4AF37]/[0.12] blur-[70px]"
                aria-hidden="true"
              />

              <img
                src={pdroxLogo}
                alt="PD ROX Creative metallic gold logo"
                className="logo-gold-blend relative z-10 h-[84%] w-[84%] object-contain"
              />

              <p className="absolute bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.34em] text-[#99958C]">
                Independent · Studio Emblem
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticHeading } from './KineticHeading';
import aureliaImg from '../assets/project-aurelia.jpg';
import brewTheoryImg from '../assets/project-brew-theory.jpg';
import asterEstatesImg from '../assets/project-aster-estates.jpg';
import velocityImg from '../assets/project-velocity.jpg';
import purevaImg from '../assets/project-pureva.jpg';
import nexbyteImg from '../assets/project-nexbyte.jpg';
import aetherImg from '../assets/project-aether.jpg';

const REEL_ITEMS = [
  { src: aureliaImg, label: 'AURELIA — Packaging' },
  { src: velocityImg, label: 'VELOCITY — Campaign' },
  { src: aetherImg, label: 'AETHER — Posters' },
  { src: brewTheoryImg, label: 'BREW THEORY — Identity' },
  { src: nexbyteImg, label: 'NEXBYTE — Product Launch' },
  { src: purevaImg, label: 'PUREVA — Skincare' },
  { src: asterEstatesImg, label: 'ASTER ESTATES — Architecture' },
];

export const ShowreelSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const headingX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  return (
    <section
      id="showreel"
      ref={ref}
      aria-label="Creative showreel visual break"
      className="relative w-full overflow-hidden bg-[#111111] py-24 sm:py-32"
    >
      <div className="gold-hairline w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(212,175,55,0.09),transparent_72%)]"
        aria-hidden="true"
      />

      {/* Overlaid Editorial Headline */}
      <div className="relative z-10 mx-auto mb-14 max-w-7xl px-5 pt-12 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.div style={{ x: headingX }}>
            <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.32em] text-[#D4AF37]">
              Visual Anthology
            </span>
            <KineticHeading
              as="h2"
              className="font-display text-[clamp(3.2rem,8.6vw,7.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[{ text: 'MADE TO' }, { text: 'STAND OUT.', gold: true }]}
            />
          </motion.div>
          <p className="max-w-xs text-sm font-light leading-relaxed text-[#99958C]">
            Identities, packaging, exhibition posters, social campaigns, and product visuals unified by disciplined craft.
          </p>
        </div>
      </div>

      {/* Smooth Cinematic Horizontal Visual Strip */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="marquee-track flex gap-6 pr-6">
          {[...REEL_ITEMS, ...REEL_ITEMS].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="group relative h-[220px] w-[320px] shrink-0 overflow-hidden border border-[#E8D5A3]/[0.14] bg-[#080808] sm:h-[260px] sm:w-[410px]"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#080808]/90 via-[#080808]/40 to-transparent p-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#E8D5A3]">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gold-hairline mt-16 w-full" aria-hidden="true" />
    </section>
  );
};

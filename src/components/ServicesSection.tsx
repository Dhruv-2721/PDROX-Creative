import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SERVICES } from '../data/services';
import { KineticHeading } from './KineticHeading';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export const ServicesSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-hidden bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading Block */}
        <div className="grid items-end gap-8 border-b border-[#E8D5A3]/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] font-medium text-[#D4AF37]">03</span>
              <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#99958C]">
                Capabilities
              </span>
            </div>

            <KineticHeading
              as="h2"
              className="font-display text-[clamp(3rem,7.8vw,7rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[
                { text: 'GOOD IDEAS.' },
                { text: 'GREAT DESIGN.', gold: true },
                { text: 'REAL IMPACT.' },
              ]}
            />
          </div>

          <p
            id="services-heading"
            className="max-w-xs text-[15px] font-light leading-relaxed text-[#99958C] lg:col-span-4 lg:justify-self-end"
          >
            Hover or click any discipline to explore how we bring strategy, craft, and visual conviction to your brand.
          </p>
        </div>

        {/* Typography-Driven List Layout */}
        <ul className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {SERVICES.map((service, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <motion.li
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.04, ease: easeEditorial }}
                onMouseEnter={() => setActiveIdx(idx)}
                className="group transition-colors duration-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left sm:py-8"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span
                      className={`font-mono text-xs transition-all duration-300 sm:text-sm ${
                        isOpen
                          ? 'translate-x-1 text-[#D4AF37]'
                          : 'text-[#99958C] group-hover:text-[#E8D5A3]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-display text-2xl font-bold uppercase tracking-[0.01em] transition-all duration-400 sm:text-4xl lg:text-5xl ${
                        isOpen
                          ? 'translate-x-2 text-[#E8D5A3]'
                          : 'text-[#F5F2EA] group-hover:text-[#E8D5A3]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-[#D4AF37] bg-[#D4AF37] text-[#080808]'
                        : 'border-white/[0.16] text-[#E8D5A3] group-hover:border-[#D4AF37]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: easeEditorial }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col justify-between gap-5 pb-8 pl-9 pr-4 sm:flex-row sm:items-end sm:pl-[4.75rem]">
                        <p className="max-w-xl text-[15px] font-light leading-relaxed text-[#99958C]">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-[#D4AF37]/30 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#E8D5A3]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

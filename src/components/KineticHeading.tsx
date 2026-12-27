import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface KineticLine {
  text: string;
  gold?: boolean;
  italicSerif?: boolean;
}

interface KineticHeadingProps {
  lines: KineticLine[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  /** Play immediately on mount (for Hero) instead of waiting for scroll in-view */
  immediate?: boolean;
  /** Show delicate gold stylus/pen-tip glint sweeping across letters like the reference video */
  showStylus?: boolean;
  delayStart?: number;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export const KineticHeading: React.FC<KineticHeadingProps> = ({
  lines,
  as = 'h2',
  className = '',
  immediate = false,
  showStylus = true,
  delayStart = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={`relative ${className}`}>
      {lines.map((line, lineIdx) => {
        const lineDelay = delayStart + lineIdx * 0.14;
        const words = line.text.split(' ');
        let charRunning = 0;

        return (
          <span key={`${line.text}-${lineIdx}`} className="relative block overflow-hidden py-[0.04em]">
            {/* Tiny animated gold drafting stylus gliding across line reveal (reference video homage) */}
            {showStylus && !prefersReduced && (
              <motion.span
                aria-hidden="true"
                initial={{ left: '-4%', opacity: 0 }}
                {...(immediate
                  ? { animate: { left: ['0%', '102%'], opacity: [0, 1, 1, 0] } }
                  : {
                      whileInView: { left: ['0%', '102%'], opacity: [0, 1, 1, 0] },
                      viewport: { once: true, amount: 0.45 },
                    })}
                transition={{
                  duration: 0.92,
                  delay: lineDelay + 0.04,
                  ease: easeEditorial,
                }}
                className="pointer-events-none absolute top-1/2 z-20 h-[2px] w-7 -translate-y-1/2 -rotate-[28deg] rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5E7C2] to-transparent shadow-[0_0_12px_rgba(212,175,55,0.65)]"
              />
            )}

            <span className="inline-flex flex-wrap gap-x-[0.22em]">
              {words.map((word, wIdx) => {
                const wordChars = word.split('');
                return (
                  <span key={`${word}-${wIdx}`} className="inline-flex overflow-hidden">
                    {wordChars.map((char, cIdx) => {
                      const idx = charRunning++;
                      const charDelay = lineDelay + idx * 0.024;
                      return (
                        <motion.span
                          key={`${char}-${cIdx}`}
                          initial={prefersReduced ? false : { y: '108%', opacity: 0.001 }}
                          {...(immediate
                            ? { animate: { y: '0%', opacity: 1 } }
                            : {
                                whileInView: { y: '0%', opacity: 1 },
                                viewport: { once: true, amount: 0.35 },
                              })}
                          transition={{
                            duration: 0.72,
                            delay: charDelay,
                            ease: easeEditorial,
                          }}
                          className={`inline-block ${
                            line.gold ? 'text-gold-metallic' : ''
                          } ${line.italicSerif ? 'font-serif italic font-medium tracking-[-0.01em]' : ''}`}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};

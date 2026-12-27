import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import { PROCESS_STEPS } from '../data/process';
import { KineticHeading } from './KineticHeading';
import aureliaImg from '../assets/project-aurelia.jpg';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 62%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const updateSlider = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updateSlider(e.clientX);
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative w-full overflow-hidden bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Split — Directly inspired by reference video's "FROM SKETCH. TO LIVE." */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] font-medium text-[#D4AF37]">02</span>
              <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#99958C]">
                Under The Hood · Process
              </span>
            </div>

            <KineticHeading
              as="h2"
              className="font-display text-[clamp(3.3rem,7.8vw,6.8rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[
                { text: 'FROM' },
                { text: 'SKETCH', gold: true },
                { text: 'TO LIVE.' },
              ]}
            />

            <p
              id="process-heading"
              className="mt-6 max-w-sm text-[15px] font-light leading-[1.7] text-[#99958C]"
            >
              Drag the gold divider to peel back the finished presentation and see the architectural blueprint behind the craft.
            </p>
          </div>

          {/* Interactive Blueprint Sketch -> Final Render Comparison Frame */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: easeEditorial }}
            className="lg:col-span-7"
          >
            <div
              ref={frameRef}
              onPointerDown={(e) => updateSlider(e.clientX)}
              onPointerMove={handlePointerMove}
              className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden border border-[#E8D5A3]/25 bg-[#101010] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)] cursor-ew-resize"
            >
              {/* Right Layer: Final Polished Photograph */}
              <img
                src={aureliaImg}
                alt="Final polished AURELIA perfume identity render"
                draggable={false}
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute bottom-4 right-4 border border-[#D4AF37]/45 bg-[#080808]/80 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3] backdrop-blur-md">
                Final Craft
              </span>

              {/* Left Clipped Layer: Architectural Wireframe / Concept Blueprint */}
              <div
                className="absolute inset-0 bg-[#12110E]"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <div className="drafting-grid absolute inset-0 opacity-90" />
                <svg
                  viewBox="0 0 800 500"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Structural drafting lines sketching the bottle & box layout */}
                  <line x1="0" y1="395" x2="800" y2="395" stroke="#E8D5A3" strokeOpacity="0.45" strokeDasharray="5 6" />
                  <line x1="286" y1="40" x2="286" y2="460" stroke="#D4AF37" strokeOpacity="0.28" strokeDasharray="3 5" />
                  <line x1="510" y1="40" x2="510" y2="460" stroke="#D4AF37" strokeOpacity="0.28" strokeDasharray="3 5" />

                  {/* Flacon wireframe */}
                  <rect x="234" y="106" width="104" height="52" rx="4" stroke="#E8D5A3" strokeOpacity="0.7" strokeWidth="1.2" />
                  <rect x="260" y="158" width="52" height="22" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1" />
                  <rect x="192" y="180" width="188" height="215" rx="6" stroke="#F5F2EA" strokeOpacity="0.65" strokeWidth="1.3" />
                  <rect x="230" y="242" width="112" height="90" stroke="#D4AF37" strokeOpacity="0.75" strokeWidth="1" />
                  <text x="286" y="294" textAnchor="middle" fill="#E8D5A3" fontSize="16" fontFamily="Cormorant Garamond, serif" letterSpacing="4">
                    AURELIA
                  </text>

                  {/* Rigid box wireframe */}
                  <rect x="414" y="88" width="192" height="307" stroke="#F5F2EA" strokeOpacity="0.6" strokeWidth="1.3" />
                  <rect x="430" y="104" width="160" height="275" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="0.9" strokeDasharray="4 4" />
                  <line x1="414" y1="88" x2="606" y2="395" stroke="#E8D5A3" strokeOpacity="0.12" />
                  <line x1="606" y1="88" x2="414" y2="395" stroke="#E8D5A3" strokeOpacity="0.12" />

                  {/* Drafting dimensions */}
                  <text x="164" y="288" textAnchor="end" fill="#99958C" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    108 mm
                  </text>
                  <text x="510" y="72" textAnchor="middle" fill="#D4AF37" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
                    GOLD FOIL — 0.4 pt
                  </text>
                  <text x="400" y="438" textAnchor="middle" fill="#99958C" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="3">
                    CONCEPT GRID / RATIO 1.618
                  </text>
                </svg>

                <span className="pointer-events-none absolute bottom-4 left-4 border border-[#E8D5A3]/35 bg-[#080808]/85 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.26em] text-[#99958C]">
                  Sketch &amp; Grid
                </span>
              </div>

              {/* Draggable Vertical Gold Divider Handle */}
              <div
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.85)]"
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D5A3] bg-[#080808]/95 text-[#E8D5A3] shadow-[0_0_24px_rgba(0,0,0,0.9)]">
                  <GripVertical className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Accessible Range Input Mirror */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#99958C]">
                Sketch
              </span>
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(sliderPos)}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare wireframe concept sketch with final design"
                className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/[0.12] accent-[#D4AF37]"
              />
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#E8D5A3]">
                Live
              </span>
            </div>
          </motion.div>
        </div>

        {/* 4-Stage Scroll-Animated Process Timeline */}
        <div className="relative mt-24 pt-6">
          {/* Desktop horizontal connecting gold line */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px bg-white/[0.1] lg:block"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#B88A36] via-[#E8D5A3] to-[#D4AF37]"
            />
          </div>

          {/* Mobile vertical connecting gold line */}
          <div
            className="pointer-events-none absolute bottom-4 left-[19px] top-10 w-px bg-white/[0.1] lg:hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
              className="h-full w-full bg-gradient-to-b from-[#B88A36] via-[#E8D5A3] to-[#D4AF37]"
            />
          </div>

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: easeEditorial }}
                className={`group relative pl-14 lg:pl-0 ${idx % 2 === 1 ? 'lg:mt-6' : ''}`}
              >
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#080808] transition-colors duration-300 group-hover:border-[#E8D5A3] group-hover:bg-[#D4AF37] lg:relative lg:mb-8 lg:h-11 lg:w-11">
                  <span className="font-mono text-xs font-medium text-[#E8D5A3] transition-colors group-hover:text-[#080808]">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-[#F5F2EA] transition-colors duration-300 group-hover:text-[#E8D5A3]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-[#99958C]">
                  {step.description}
                </p>
                <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.22em] text-[#B88A36]">
                  {step.artifact}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

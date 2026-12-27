import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { KineticHeading } from './KineticHeading';
import { SculptureFallback } from './SculptureFallback';
import pdroxLogo from '../assets/pdrox-logo.jpg';

const LazyHero3D = lazy(() => import('./Hero3D'));

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC = () => {
  const [enable3D, setEnable3D] = useState(false);
  const { scrollY } = useScroll();
  const frameParallax = useTransform(scrollY, [0, 700], [0, 56]);
  const titleParallax = useTransform(scrollY, [0, 700], [0, -28]);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isNarrow = window.innerWidth < 768;
      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      } catch {
        hasWebGL = false;
      }
      setEnable3D(!reduced && !isNarrow && hasWebGL);
    };

    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Introducing PD ROCKS Creative"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#080808] pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle architectural drafting grid */}
      <div
        className="drafting-grid pointer-events-none absolute inset-0 opacity-75"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 72% at 50% 45%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 72% at 50% 45%, black 25%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Warm restrained gold studio aura */}
      <div
        className="pointer-events-none absolute -top-32 right-[12%] h-[480px] w-[480px] rounded-full bg-[#B88A36]/[0.11] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top chapter strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D5A3]/[0.12] pb-4"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.32em] text-[#E8D5A3]">
              Independent Creative Studio
            </span>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-[#99958C] sm:inline">
            &ldquo;We Make Ideas Impossible to Ignore.&rdquo;
          </span>
        </motion.div>

        {/* Main Editorial Split Grid (Reference Video Inspired) */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Monumental Condensed Headline + Intro + CTAs */}
          <motion.div style={{ y: titleParallax }} className="lg:col-span-7">
            <KineticHeading
              as="h1"
              immediate
              delayStart={0.12}
              className="font-display text-[clamp(3.6rem,9.6vw,8.6rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[
                { text: 'DESIGN' },
                { text: 'THAT' },
                { text: 'LEAVES', gold: true },
                { text: 'A MARK.' },
              ]}
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.72, ease: easeEditorial }}
              className="mt-8 max-w-lg text-[15px] font-light leading-[1.72] text-[#99958C] sm:text-base"
            >
              We build bold visual identities, meaningful graphics, and digital experiences that make brands unforgettable.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.86, ease: easeEditorial }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('#work')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#080808] transition-all duration-300 hover:bg-[#E8D5A3] hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.5)]"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#E8D5A3]/30 bg-transparent px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#F5F2EA] transition-all duration-300 hover:border-[#D4AF37] hover:text-[#E8D5A3]"
              >
                <span>Let&apos;s Create Something</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Editorial Gallery Frame with Interactive Gold 3D Sculpture + Drafting Marks */}
          <motion.div
            style={{ y: frameParallax }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.35, ease: easeEditorial }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Corner architectural crop ticks (echoing editorial print plates) */}
              <span className="pointer-events-none absolute -left-3 -top-3 h-6 w-6 border-l border-t border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -right-3 -top-3 h-6 w-6 border-r border-t border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 border-b border-l border-[#D4AF37]/65" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-[#D4AF37]/65" aria-hidden="true" />

              {/* Framed dark studio plate */}
              <div className="relative overflow-hidden border border-[#E8D5A3]/[0.16] bg-[#0D0D0D] shadow-[0_32px_90px_-25px_rgba(0,0,0,0.95)]">
                {/* Top plate metadata bar */}
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.26em] text-[#99958C]">
                  <span>Plate — 00</span>
                  <span className="text-[#E8D5A3]">PD ROX</span>
                </div>

                {/* Interactive 3D Metallic Gold Sculpture Stage */}
                <div className="relative aspect-[4/4.3] w-full bg-[radial-gradient(ellipse_at_center,rgba(184,138,54,0.12)_0%,#0D0D0D_68%)]">
                  {enable3D ? (
                    <Suspense fallback={<SculptureFallback />}>
                      <LazyHero3D />
                    </Suspense>
                  ) : (
                    <SculptureFallback />
                  )}
                </div>

                {/* Bottom plate signature lockup with real gold logo */}
                <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#090909] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={pdroxLogo}
                      alt="PD ROX Creative emblem"
                      className="logo-gold-blend h-8 w-8 object-contain"
                    />
                    <div className="leading-none">
                      <p className="font-serif text-xs font-semibold tracking-[0.18em] text-[#E8D5A3]">
                        PD ROCKS CREATIVE
                      </p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-[#99958C]">
                        Identity · Print · Digital
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    Studio
                  </span>
                </div>
              </div>

              {/* Right-side vertical editorial capabilities list (echoing reference video right meta) */}
              <div className="mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-[#99958C]">
                <span>01 / Identity</span>
                <span>02 / Campaigns</span>
                <span>03 / 3D Craft</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.1 }}
        className="mt-12 flex justify-center lg:absolute lg:bottom-7 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <button
          type="button"
          onClick={() => scrollTo('#work')}
          aria-label="Scroll to selected works"
          className="group flex flex-col items-center gap-2 text-[#99958C] transition-colors hover:text-[#E8D5A3]"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.32em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-[#E8D5A3]/30 p-1 group-hover:border-[#D4AF37]"
          >
            <ArrowDown className="h-3 w-3 text-[#D4AF37]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};

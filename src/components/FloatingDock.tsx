import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const FloatingDock: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 md:block"
    >
      <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-[#E8D5A3]/25 bg-[#0D0D0D]/88 px-4 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <span className="font-serif text-xs font-semibold tracking-[0.14em] text-[#E8D5A3]">
          PD ROCKS
        </span>

        {/* Thin reading progress rail */}
        <div className="h-px w-20 overflow-hidden bg-white/[0.12]" aria-hidden="true">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#D4AF37]"
          />
        </div>

        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#99958C]">
          <button
            type="button"
            onClick={() => jumpTo('#work')}
            className="transition-colors hover:text-[#E8D5A3]"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => jumpTo('#process')}
            className="transition-colors hover:text-[#E8D5A3]"
          >
            Process
          </button>
          <button
            type="button"
            onClick={() => jumpTo('#contact')}
            className="rounded-full bg-[#D4AF37] px-3 py-1 font-semibold text-[#080808] transition-colors hover:bg-[#E8D5A3]"
          >
            Let&apos;s Talk
          </button>
        </div>
      </div>
    </motion.div>
  );
};

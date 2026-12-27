import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<'default' | 'link' | 'view'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 34, mass: 0.42 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 34, mass: 0.42 });

  useEffect(() => {
    if (prefersReduced) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      const active = media.matches;
      setEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('a, button, [role="button"], input, select, textarea, label')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || prefersReduced) return null;

  const size = variant === 'view' ? 96 : variant === 'link' ? 40 : 22;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor:
            variant === 'view'
              ? 'rgba(212, 175, 55, 0.94)'
              : variant === 'link'
                ? 'rgba(232, 213, 163, 0.08)'
                : 'rgba(0, 0, 0, 0)',
          borderColor:
            variant === 'view'
              ? 'rgba(245, 242, 234, 0.25)'
              : variant === 'link'
                ? 'rgba(232, 213, 163, 0.72)'
                : 'rgba(212, 175, 55, 0.48)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {variant === 'view' && (
          <span className="px-2 text-center font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.16em] text-[#080808]">
            View
            <br />
            Project
          </span>
        )}
      </motion.div>

      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && variant !== 'view' ? 1 : 0,
          scale: variant === 'link' ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#E8D5A3]"
      />
    </div>
  );
};

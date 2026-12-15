import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery';

export default function CustomCursor() {
  const isTouch = useMediaQuery('(pointer: coarse)');
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || reduced) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, input, select, [role="button"], .card-editorial');
      setHovered(Boolean(target));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isTouch, reduced, visible]);

  if (isTouch || reduced || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        animate={{
          x: pos.x - (hovered ? 18 : 12),
          y: pos.y - (hovered ? 18 : 12),
          width: hovered ? 36 : 24,
          height: hovered ? 36 : 24,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.4 }}
        className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full border border-charcoal/40 mix-blend-difference"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${pos.x - 2.5}px, ${pos.y - 2.5}px, 0)` }}
        className="pointer-events-none fixed left-0 top-0 z-[70] h-[5px] w-[5px] rounded-full bg-charcoal"
      />
    </>
  );
}

import { useRef, useState, useCallback } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

export function useMagnetic(strength = 0.25) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const onMouseMove = useCallback(
    (e) => {
      if (reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      setPosition({ x, y });
    },
    [reduced, strength]
  );

  const onMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return { ref, position, onMouseMove, onMouseLeave };
}

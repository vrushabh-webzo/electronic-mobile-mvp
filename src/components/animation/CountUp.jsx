import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function CountUp({ value, formatter = (v) => Math.round(v), duration = 1.1 }) {
  const [display, setDisplay] = useState(value);
  const elRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration,
        ease: 'power3.out',
        scrollTrigger: elRef.current
          ? {
              trigger: elRef.current,
              start: 'top 90%',
              once: true,
            }
          : undefined,
        onUpdate: () => setDisplay(obj.val),
      });
    }, elRef);

    return () => ctx.revert();
  }, [value, duration, reduced]);

  return <span ref={elRef}>{formatter(display)}</span>;
}

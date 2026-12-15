import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function SplitTextReveal({
  text,
  italicText,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const containerRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll('.split-word');
      const italicWords = containerRef.current.querySelectorAll('.split-italic-word');

      const animConfig = {
        y: '0%',
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.055,
        delay,
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: containerRef.current,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { y: '110%', opacity: 0 },
        animConfig
      );

      if (italicWords.length > 0) {
        const italicConfig = {
          y: '0%',
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          delay: delay + words.length * 0.055 + 0.08,
        };
        if (!immediate) {
          italicConfig.scrollTrigger = {
            trigger: containerRef.current,
            start: 'top 86%',
            once: true,
          };
        }
        gsap.fromTo(italicWords, { y: '110%', opacity: 0 }, italicConfig);
      }
    }, containerRef);

    return () => ctx.revert();
  }, [reduced, delay, immediate]);

  const regularWords = text ? text.split(' ') : [];
  const italicWords = italicText ? italicText.split(' ') : [];

  if (reduced) {
    return (
      <Tag className={className}>
        {text} {italicText && <span className="italic">{italicText}</span>}
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef} className={className}>
      {regularWords.map((word, idx) => (
        <span key={`w-${idx}`} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.26em]">
          <span className="split-word inline-block will-change-transform">{word}</span>
        </span>
      ))}
      {italicWords.map((word, idx) => (
        <span key={`iw-${idx}`} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.26em]">
          <span className="split-italic-word inline-block italic will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxBgProps {
  src: string;
  alt: string;
  /** Vertical parallax travel percentage (e.g. -10 to 10) */
  yPercent?: number;
  className?: string;
}

/**
 * Full-bleed background image with GSAP ScrollTrigger transform-only parallax.
 * Disabled automatically when prefers-reduced-motion is active.
 */
export const ParallaxBg: React.FC<ParallaxBgProps> = ({
  src,
  alt,
  yPercent = -10,
  className = '',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -yPercent / 2 },
        {
          yPercent: yPercent / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [yPercent]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-y-8 inset-x-0"
    >
      <SafeImage src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />
    </div>
  );
};

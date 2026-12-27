import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface DustParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

const MAX_SPARKLES = 28;

export const Sparkles: React.FC<{ density?: number; className?: string }> = ({
  density = 24,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cappedCount = Math.min(density, MAX_SPARKLES);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 430;
      const h = parent ? parent.clientHeight : 844;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const wInit = canvas.width / dpr || 430;
    const hInit = canvas.height / dpr || 844;

    const particles: DustParticle[] = Array.from({ length: cappedCount }, () => ({
      x: Math.random() * wInit,
      y: Math.random() * hInit,
      r: 0.7 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.3,
      alpha: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawStatic = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 200, 114, ${p.alpha * 0.65})`;
        ctx.fill();
      }
    };

    if (shouldReduceMotion) {
      drawStatic();
      return () => window.removeEventListener('resize', resize);
    }

    const render = (time: number) => {
      if (document.hidden) {
        animId = 0;
        return;
      }

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = h + 8;
          p.x = Math.random() * w;
        }
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;

        const twinkle = 0.45 + 0.55 * Math.sin(time * 0.002 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 200, 114, ${p.alpha * twinkle})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (animId) {
          window.cancelAnimationFrame(animId);
          animId = 0;
        }
      } else if (!animId) {
        animId = window.requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    if (!document.hidden) {
      animId = window.requestAnimationFrame(render);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [density, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${className}`}
    />
  );
};

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Petal {
  kind: 'petal' | 'star';
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

const COLORS = ['#F4C6C0', '#F2A7A0', '#E8C872'];
const MAX_PETALS = 16;

/**
 * Small drifting blush & coral petals and tiny stars rendered behind text.
 * Capped for 60fps on mid-range mobile and paused when the tab is hidden.
 */
export const PetalsCanvas: React.FC<{ count?: number; className?: string }> = ({
  count = 14,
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
    const cappedCount = Math.min(count, MAX_PETALS);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 430;
      const h = parent ? parent.clientHeight : 600;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const wInit = canvas.width / dpr || 430;
    const hInit = canvas.height / dpr || 600;

    const items: Petal[] = Array.from({ length: cappedCount }, (_, i) => ({
      kind: i % 3 === 0 ? 'star' : 'petal',
      x: Math.random() * wInit,
      y: Math.random() * hInit,
      size: i % 3 === 0 ? 2.2 + Math.random() * 2 : 4 + Math.random() * 4.5,
      vx: -0.22 + Math.random() * 0.44,
      vy: 0.26 + Math.random() * 0.42,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      color: i % 3 === 0 ? '#E8C872' : COLORS[i % 2],
      alpha: 0.32 + Math.random() * 0.38,
    }));

    const drawItem = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.kind === 'petal') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        for (let j = 0; j < 4; j++) {
          const angle = (j * Math.PI) / 2;
          ctx.lineTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size);
          ctx.lineTo(
            Math.cos(angle + Math.PI / 4) * (p.size * 0.35),
            Math.sin(angle + Math.PI / 4) * (p.size * 0.35)
          );
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    if (shouldReduceMotion) {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      items.forEach(drawItem);
      return () => window.removeEventListener('resize', resize);
    }

    const render = () => {
      if (document.hidden) {
        animId = 0;
        return;
      }

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (const p of items) {
        p.x += p.vx + Math.sin(p.y * 0.02) * 0.16;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > h + 12) {
          p.y = -12;
          p.x = Math.random() * w;
        }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        drawItem(p);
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
  }, [count, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[5] h-full w-full ${className}`}
    />
  );
};

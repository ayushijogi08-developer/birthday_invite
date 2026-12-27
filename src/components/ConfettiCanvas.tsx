import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  color: string;
  life: number;
}

const CONFETTI_COLORS = ['#E8C872', '#C9A24B', '#F4C6C0', '#F2A7A0', '#CFE8E4', '#FAF6EC'];

/**
 * Fires a celebratory confetti burst whenever `trigger` increments (> 0).
 */
export const ConfettiCanvas: React.FC<{ trigger: number }> = ({ trigger }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (trigger <= 0 || shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.parentElement?.clientWidth || 430;
    const h = canvas.parentElement?.clientHeight || 844;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pieces: ConfettiPiece[] = Array.from({ length: 65 }, (_, i) => {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 2.5 + Math.random() * 6.5;
      return {
        x: w / 2,
        y: h * 0.45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        w: 4 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        life: 1,
      };
    });

    let animId = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;

      for (const p of pieces) {
        if (p.life <= 0.02) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16; // gravity
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 0.012;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (alive) {
        animId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    animId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animId);
    };
  }, [trigger, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 mx-auto max-w-[430px]"
    />
  );
};

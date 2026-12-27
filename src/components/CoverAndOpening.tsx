import React, { useEffect, useState } from 'react';
import { motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Sparkles as SparklesIcon } from 'lucide-react';
import type { InviteConfig } from '../config/invite.config';
import { SafeImage } from './SafeImage';
import { GoldText } from './GoldText';

export type InvitePhase = 'preloading' | 'cover' | 'opening' | 'opened';

interface CoverAndOpeningProps {
  config: InviteConfig;
  phase: InvitePhase;
  onStartOpen: () => void;
  onStartIris: () => void;
  onCompleteOpen: () => void;
  onBurstConfetti: () => void;
}

const RISE_SPARKLES = [
  { id: 1, cls: '.rise-sp-1', x: -48, y: -120, size: 14, at: 1.5 },
  { id: 2, cls: '.rise-sp-2', x: 42, y: -135, size: 12, at: 1.62 },
  { id: 3, cls: '.rise-sp-3', x: -18, y: -165, size: 16, at: 1.74 },
  { id: 4, cls: '.rise-sp-4', x: 56, y: -95, size: 11, at: 1.82 },
  { id: 5, cls: '.rise-sp-5', x: -62, y: -88, size: 12, at: 1.68 },
  { id: 6, cls: '.rise-sp-6', x: 16, y: -175, size: 13, at: 1.9 },
];

export const CoverAndOpening: React.FC<CoverAndOpeningProps> = ({
  config,
  phase,
  onStartOpen,
  onStartIris,
  onCompleteOpen,
  onBurstConfetti,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [scope, animate] = useAnimate();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const lidOffsetX = config.lidOffset?.x ?? 0;
  const lidOffsetY = config.lidOffset?.y ?? 0;
  const rimY = config.rimY ?? 45;
  const balloonsStartX = config.balloonsStart?.x ?? 0;
  const balloonsStartY = config.balloonsStart?.y ?? 68;

  // Iris reveal: a soft circular hole that grows from the box centre (mask is 'none' until it starts)
  const irisR = useMotionValue(-80);
  const irisMask = useTransform(irisR, (v) =>
    v <= -79
      ? 'none'
      : `radial-gradient(circle at 50% 52%, transparent ${v}px, #000 ${v + 70}px)`
  );

  // Pointer tilt on desktop/touch drag
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'cover' || shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      rotateY: nx * 10,
      rotateX: -ny * 8,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  // Device orientation tilt on mobile
  useEffect(() => {
    if (phase !== 'cover' || shouldReduceMotion) return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const clampedY = Math.max(-12, Math.min(12, e.gamma * 0.35));
      const clampedX = Math.max(-10, Math.min(10, (e.beta - 45) * 0.25));
      setTilt({ rotateX: -clampedX, rotateY: clampedY });
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [phase, shouldReduceMotion]);

  // Unified timeline-driven opening sequence (~4.1s, transform & opacity only)
  useEffect(() => {
    if (phase !== 'opening') return;

    if (shouldReduceMotion) {
      onBurstConfetti();
      const ctrl = animate(
        scope.current,
        { opacity: 0 },
        { duration: 0.6, ease: 'easeOut' }
      );
      const tDone = window.setTimeout(onCompleteOpen, 600);
      return () => {
        ctrl.stop();
        window.clearTimeout(tDone);
      };
    }

    const tConfetti = window.setTimeout(onBurstConfetti, 1450);
    const tIris = window.setTimeout(onStartIris, 3200);
    const tDone = window.setTimeout(onCompleteOpen, 4100);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sequence: any[] = [
      // 0.00s: title, footer and button fade out (box is already shown as lid + base, so NO image swap)
      ['.cover-header', { opacity: 0, y: -14 }, { duration: 0.3, ease: 'easeOut', at: 0 }],
      ['.cover-footer', { opacity: 0 }, { duration: 0.3, ease: 'easeOut', at: 0 }],
      ['.cover-cta', { opacity: 0, y: 10 }, { duration: 0.3, ease: 'easeOut', at: 0 }],

      // 0.00s: box shakes while the glow brightens
      [
        '.box-stack',
        { rotate: [0, -2.5, 2.5, -2.5, 2.5, 0], y: [0, -4, 2, -4, 2, 0] },
        { duration: 0.4, ease: 'easeInOut', at: 0 },
      ],
      ['.box-glow', { opacity: 0.82, scale: 1.32 }, { duration: 0.4, ease: 'easeOut', at: 0 }],

      // 0.40s: RIBBON CUT - bright slash across the knot + sparkle
      [
        '.cut-slash',
        { scaleX: [0.05, 1.2, 0.9], opacity: [0, 1, 0], rotate: -32 },
        { duration: 0.25, ease: 'easeOut', at: 0.4 },
      ],
      [
        '.cut-sparkle',
        { scale: [0.2, 1.5, 0.5], opacity: [0, 1, 0], rotate: 25 },
        { duration: 0.32, ease: 'easeOut', at: 0.45 },
      ],

      // 0.95s: LID LIFT - the plain lid rises, tilts and drifts away
      [
        '.open-lid',
        {
          x: [lidOffsetX, lidOffsetX - 20, lidOffsetX - 50],
          y: [lidOffsetY, lidOffsetY - 120, lidOffsetY - 260],
          rotate: [0, -14, -20],
          scale: [1, 0.97, 0.88],
          opacity: [1, 1, 0],
        },
        { duration: 0.8, times: [0, 0.55, 1], ease: 'easeOut', at: 0.95 },
      ],

      // 1.40s: warm light pours out of the open box
      ['.box-glow', { scale: 1.7, opacity: 1 }, { duration: 0.5, ease: 'easeOut', at: 1.4 }],

      // 1.50s: BALLOONS RISE OUT OF THE BOX (clipped at the front rim, so they come from inside)
      [
        '.balloon-cluster',
        {
          x: [balloonsStartX, -30, -88],
          y: [balloonsStartY, -70, -190],
          scale: [0.3, 0.78, 1],
          opacity: [0, 1, 1],
          rotate: [0, -4, -3],
        },
        { duration: 1.1, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1], at: 1.5 },
      ],
      [
        '.balloon-cluster',
        { y: [-190, -198, -190, -196], rotate: [-3, -1, -4, -2] },
        { duration: 1.5, ease: 'easeInOut', at: 2.6 },
      ],

      // 1.75s: the "25" follows
      [
        '.balloon-25',
        {
          x: [balloonsStartX, 26, 76],
          y: [balloonsStartY, -40, -118],
          scale: [0.3, 0.78, 1],
          opacity: [0, 1, 1],
          rotate: [0, 4, 2.5],
        },
        { duration: 1.1, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1], at: 1.75 },
      ],
      [
        '.balloon-25',
        { y: [-118, -126, -118, -124], rotate: [2.5, 4.5, 1.5, 3] },
        { duration: 1.35, ease: 'easeInOut', at: 2.85 },
      ],

      // sparkles shooting up from the opening during the rise
      ...RISE_SPARKLES.map((sp) => [
        sp.cls,
        { x: [0, sp.x], y: [36, sp.y], scale: [0.2, 1.15, 0], opacity: [0, 1, 0] },
        { duration: 0.9, ease: 'easeOut', at: sp.at + 0.05 },
      ]),

      // 2.85s: 4-point diamond sparkle at the opening
      [
        '.opening-diamond-sparkle',
        { scale: [0.2, 1.35, 0.85], opacity: [0, 1, 0], rotate: [-20, 15] },
        { duration: 0.45, ease: 'easeOut', at: 2.85 },
      ],
    ];

    // 3.20s: IRIS REVEAL - a soft circle grows from the box centre and opens onto the intro scene
    const irisCtrl = animate(irisR, 720, { duration: 0.9, delay: 3.2, ease: [0.4, 0, 0.2, 1] });

    const controls = animate(sequence);

    return () => {
      controls.stop();
      irisCtrl.stop();
      irisR.set(-80);
      window.clearTimeout(tConfetti);
      window.clearTimeout(tIris);
      window.clearTimeout(tDone);
    };
  }, [
    phase,
    shouldReduceMotion,
    animate,
    scope,
    lidOffsetX,
    lidOffsetY,
    balloonsStartX,
    balloonsStartY,
    irisR,
    onBurstConfetti,
    onStartIris,
    onCompleteOpen,
  ]);

  if (phase === 'opened' || phase === 'preloading') return null;

  const isOpening = phase === 'opening';
  const baseImgSrc = config.images.giftBaseOpen;
  // Lid is cut from the closed-box image so it matches the base size/angle exactly
  const lidImgSrc = config.images.giftClosed;

  return (
    <motion.div
      ref={scope}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="fixed inset-0 z-40 mx-auto flex max-w-[430px] flex-col items-center justify-between overflow-hidden bg-navy px-6 py-12 text-center"
      style={{ perspective: 900, willChange: 'opacity', maskImage: irisMask, WebkitMaskImage: irisMask }}
    >
      {/* Cover background */}
      <SafeImage
        src={config.images.coverBg}
        alt="Midnight starlight cover background"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/75" />

      {/* Top Header: YOU'RE INVITED */}
      <div
        className="cover-header relative z-20 mt-4"
        style={{ willChange: 'transform, opacity' }}
      >
        <p className="label-marcellus text-[12px] text-champagne drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          YOU&apos;RE INVITED
        </p>
        <h1 className="mt-3 font-script text-6xl leading-none">
          <GoldText variant="onDark">{config.celebrant}</GoldText>
        </h1>
        <p className="mt-1 font-display text-lg text-blush/95">
          {config.editionLabel}
        </p>
      </div>

      {/* Center Gift Box + Layered Opening Sequence */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        <motion.button
          type="button"
          onClick={phase === 'cover' ? onStartOpen : undefined}
          disabled={isOpening}
          aria-label="Open birthday invitation"
          animate={
            phase === 'cover'
              ? {
                y: shouldReduceMotion ? 0 : [0, -8, 0],
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }
              : { y: 0, rotateX: 0, rotateY: 0 }
          }
          transition={
            phase === 'cover'
              ? {
                y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                rotateX: { type: 'spring', stiffness: 120, damping: 16 },
                rotateY: { type: 'spring', stiffness: 120, damping: 16 },
              }
              : { duration: 0.15 }
          }
          className="relative flex flex-col items-center focus:outline-none"
          style={{ willChange: 'transform' }}
        >
          {/* Single wrapper: all layers absolutely positioned at same size & origin */}
          <div
            className="box-stack relative h-72 w-72"
            style={{ willChange: 'transform' }}
          >
            {/* z1: Warm gold glow (soft radial gradient, never a hard circle) */}
            <div
              className="box-glow pointer-events-none absolute -inset-6 z-10 rounded-full opacity-25 blur-2xl"
              style={{
                willChange: 'transform, opacity',
                background:
                  'radial-gradient(circle, rgba(232,200,114,0.65) 0%, rgba(201,162,75,0.28) 45%, rgba(21,38,94,0) 74%)',
              }}
            />

            {/* z2: giftbox-base-open.png */}
            <div
              className="open-base pointer-events-none absolute inset-0 z-20"
            >
              <SafeImage
                src={baseImgSrc}
                alt="Open gift box base"
                className="h-full w-full object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.7)]"
              />
            </div>

            {/* z3: balloons.png & balloons-25.png clipped at front rim line (rimY) */}
            <div
              className="pointer-events-none absolute inset-0 z-30"
              style={{
                clipPath: `inset(-300% -100% ${100 - rimY}% -100%)`,
              }}
            >
              {/* Balloon cluster: starts inside box, rises to up-left (-22%, -62%) */}
              <div
                className="balloon-cluster absolute inset-x-0 top-0 mx-auto h-56 w-40 opacity-0"
                style={{
                  transform: `translate(${balloonsStartX}px, ${balloonsStartY}px) scale(0.3)`,
                  transformOrigin: '50% 90%',
                  willChange: 'transform, opacity',
                }}
              >
                <SafeImage
                  src={config.images.balloonsCluster}
                  alt="Celebration balloons"
                  className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* "25" balloons: follows +0.25s later to up-right (+20%, -45%) */}
              <div
                className="balloon-25 absolute inset-x-0 top-0 mx-auto h-44 w-44 opacity-0"
                style={{
                  transform: `translate(${balloonsStartX}px, ${balloonsStartY}px) scale(0.3)`,
                  transformOrigin: '50% 90%',
                  willChange: 'transform, opacity',
                }}
              >
                <SafeImage
                  src={config.images.balloons25}
                  alt={`Number ${config.age ?? 25} gold balloon`}
                  className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Sparkles shooting up from the opening during the rise */}
              {RISE_SPARKLES.map((sp) => (
                <svg
                  key={sp.id}
                  width={sp.size}
                  height={sp.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`${sp.cls.slice(1)} pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0`}
                  style={{ willChange: 'transform, opacity' }}
                >
                  <path
                    d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z"
                    fill="#FFF4D6"
                  />
                </svg>
              ))}
            </div>

            {/* z4: lid = giftbox-closed.png clipped above the gold seam line (ribbon + bow stay on it).
                Inner box is 4:3 (same as the PNG) so the clip % maps exactly onto the image. */}
            <div
              className="open-lid pointer-events-none absolute inset-0 z-40"
              style={{
                willChange: 'transform, opacity',
                filter: 'drop-shadow(0 20px 28px rgba(0,0,0,0.6))',
              }}
            >
              <div
                className="absolute inset-x-0 top-[12.5%] h-[75%]"
                style={{
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 45.7%, 80.7% 45.7%, 49.7% 70.8%, 19.5% 45.7%, 0 45.7%)',
                }}
              >
                <SafeImage
                  src={lidImgSrc}
                  alt="Gift box lid"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* z4: Diagonal gold slash line + sparkle burst at 0.35s */}
            <div
              className="cut-slash pointer-events-none absolute top-[45%] left-[53%] z-[60] h-[3px] w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FFF7DF] to-transparent opacity-0 shadow-[0_0_16px_#E8C872]"
              style={{ willChange: 'transform, opacity' }}
            />
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              className="cut-sparkle pointer-events-none absolute top-[45%] left-[53%] z-[60] -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{ willChange: 'transform, opacity' }}
            >
              <path
                d="M21 2 L24 18 L40 21 L24 24 L21 40 L18 24 L2 21 L18 18 Z"
                fill="#FFF7DF"
                stroke="#E8C872"
                strokeWidth="1"
              />
            </svg>

            {/* z4: 2.80s 4-point diamond sparkle flash at the box opening */}
            <svg
              width="96"
              height="96"
              viewBox="0 0 96 96"
              fill="none"
              className="opening-diamond-sparkle pointer-events-none absolute top-[40%] left-1/2 z-[60] -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{ willChange: 'transform, opacity' }}
            >
              <path
                d="M48 4 L54 42 L92 48 L54 54 L48 92 L42 54 L4 48 L42 42 Z"
                fill="#FFF4D6"
                stroke="#E8C872"
                strokeWidth="1.5"
              />
            </svg>

          </div>
        </motion.button>

        {/* TAP TO OPEN pill button with subtle gold pulse */}
        <motion.button
          type="button"
          onClick={phase === 'cover' ? onStartOpen : undefined}
          animate={
            isOpening || shouldReduceMotion
              ? undefined
              : {
                boxShadow: [
                  '0 0 0px rgba(232,200,114,0.2)',
                  '0 0 22px rgba(232,200,114,0.55)',
                  '0 0 0px rgba(232,200,114,0.2)',
                ],
              }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="cover-cta label-marcellus mt-3 inline-flex items-center gap-2 rounded-full border border-champagne/65 bg-navy/65 px-7 py-2.5 text-[11px] text-champagne backdrop-blur-md"
          style={{ willChange: 'transform, opacity' }}
        >
          <SparklesIcon className="h-3.5 w-3.5" />
          {isOpening ? 'Opening...' : 'TAP TO OPEN'}
        </motion.button>
      </div>

      <p
        className="cover-footer label-marcellus relative z-20 text-[10px] text-ivory/80 opacity-80"
        style={{ willChange: 'opacity' }}
      >
        {config.hosts}
      </p>
    </motion.div>
  );
};
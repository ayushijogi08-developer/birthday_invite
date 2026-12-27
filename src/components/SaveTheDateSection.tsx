import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { Flame as FlameIcon } from 'lucide-react';
import type { InviteConfig } from '../config/invite.config';
import { useCountdown } from '../hooks/useCountdown';
import { SafeImage } from './SafeImage';
import { ParallaxBg } from './ParallaxBg';
import { Sparkles } from './Sparkles';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { Reveal } from './Reveal';

interface SaveTheDateSectionProps {
  config: InviteConfig;
  onCelebrate?: () => void;
}

const GOLD_DUST = [
  { id: 1, x: -12, y: -42, delay: 0.04, size: 4 },
  { id: 2, x: 10, y: -56, delay: 0.12, size: 3 },
  { id: 3, x: -4, y: -68, delay: 0.2, size: 5 },
  { id: 4, x: 16, y: -38, delay: 0.28, size: 3 },
  { id: 5, x: -18, y: -52, delay: 0.36, size: 4 },
];

const SMOKE_WISPS = [
  { id: 1, x: -8, y: -48, delay: 0, width: 12, height: 22 },
  { id: 2, x: 6, y: -64, delay: 0.12, width: 16, height: 26 },
  { id: 3, x: -3, y: -78, delay: 0.24, width: 14, height: 24 },
];

/**
 * CSS-animated teardrop flame with ignition flash and glowing halo.
 * Positioned at the cake's candle wick with config.flameOffset nudging.
 */
const Flame: React.FC<{
  lit: boolean;
  offsetX: number;
  offsetY: number;
  reducedMotion: boolean;
  onTap?: () => void;
}> = ({ lit, offsetX, offsetY, reducedMotion, onTap }) => {
  return (
    <div
      className="absolute z-30"
      style={{
        left: `calc(50.84% + ${offsetX}px)`,
        top: `calc(1.5% + ${offsetY}px)`,
        transform: 'translate(-50%, -100%)',
      }}
    >
      {/* Ignition bright flash */}
      {lit && !reducedMotion && (
        <motion.div
          key="ignite-flash"
          initial={{ scale: 0.2, opacity: 0.95 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="pointer-events-none absolute -top-2 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full"
          style={{
            willChange: 'transform, opacity',
            background:
              'radial-gradient(circle, rgba(255,247,214,0.95) 0%, rgba(255,213,107,0.45) 45%, rgba(242,163,58,0) 75%)',
          }}
        />
      )}

      {/* Gold dust particles rising on ignition */}
      {lit &&
        !reducedMotion &&
        GOLD_DUST.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 0 }}
            animate={{
              x: p.x,
              y: p.y,
              scale: [0.4, 1, 0],
              opacity: [0, 0.95, 0],
            }}
            transition={{ duration: 1.25, delay: p.delay, ease: 'easeOut' }}
            className="pointer-events-none absolute top-2 left-1/2 rounded-full bg-[#fff4d6]"
            style={{
              width: p.size,
              height: p.size,
              willChange: 'transform, opacity',
              boxShadow: '0 0 8px rgba(232,200,114,0.9)',
            }}
          />
        ))}

      {/* Interactive teardrop flame */}
      <motion.button
        type="button"
        onClick={onTap}
        aria-label={lit ? 'Tap the flame to make a wish' : 'Tap to relight candle'}
        initial={false}
        animate={
          lit
            ? { scale: 1, opacity: 1 }
            : { scale: 0, opacity: 0 }
        }
        transition={
          reducedMotion
            ? { duration: 0.2 }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative flex h-11 w-11 cursor-pointer items-end justify-center focus:outline-none"
        style={{ transformOrigin: '50% 100%', willChange: 'transform, opacity' }}
      >
        <span
          className="flame relative bottom-1 left-0"
          style={{ position: 'relative', willChange: 'transform' }}
        />
      </motion.button>
    </div>
  );
};

/**
 * Minimal luxury countdown numeral with short slide-up + fade on change (no blur, no strike line).
 */
const LuxuryDigit: React.FC<{
  value: number;
  label: string;
  reducedMotion: boolean;
}> = ({ value, label, reducedMotion }) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-1 flex-col items-center">
      <div className="relative flex h-10 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={formatted}
            initial={reducedMotion ? { opacity: 0 } : { y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="font-display text-[32px] leading-none tabular-nums"
            style={{ willChange: 'transform, opacity' }}
          >
            <GoldText variant="onDark">{formatted}</GoldText>
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="label-marcellus mt-2 text-[10px] tracking-[0.26em] text-ivory/75">
        {label}
      </span>
    </div>
  );
};

export const SaveTheDateSection: React.FC<SaveTheDateSectionProps> = ({
  config,
  onCelebrate,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { days, hours, minutes, seconds, isPast } = useCountdown(config.date);

  const [hasRevealed, setHasRevealed] = useState(false);
  const [isFlameLit, setIsFlameLit] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [smokeKey, setSmokeKey] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const dragX = useMotionValue(0);
  const glowOpacity = useTransform(dragX, [0, 210], [0.15, 0.9]);

  const parsedDate = useMemo(() => {
    const dateObj = new Date(`${config.date}T00:00:00`);
    if (Number.isNaN(dateObj.getTime())) {
      return {
        month: 'MARCH',
        day: '20',
        year: '2027',
      };
    }
    return {
      month: dateObj
        .toLocaleDateString('en-US', { month: 'long' })
        .toUpperCase(),
      day: String(dateObj.getDate()),
      year: String(dateObj.getFullYear()),
    };
  }, [config.date]);

  const triggerVibrate = (pattern: number[]) => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  };

  const ignite = () => {
    if (hasRevealed) return;
    setHasRevealed(true);
    window.setTimeout(
      () => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      80
    );
    setIsFlameLit(true);
    setWishMade(false);
    triggerVibrate([30, 40, 60]);
  };

  const handleToggleWish = () => {
    if (!hasRevealed) return;
    if (isFlameLit) {
      // Blow out flame with smoke wisps, gold confetti & vibration
      setIsFlameLit(false);
      setWishMade(true);
      setSmokeKey((k) => k + 1);
      triggerVibrate([25, 35, 50]);
      onCelebrate?.();
    } else {
      // Relight flame
      setIsFlameLit(true);
      setWishMade(false);
      triggerVibrate([20, 30]);
    }
  };

  const handleDrag = () => {
    if (hasRevealed) return;
    const trackWidth = trackRef.current?.clientWidth || 280;
    const threshold = trackWidth - 72;
    if (dragX.get() >= threshold) {
      ignite();
    }
  };

  const handleDragEnd = () => {
    if (hasRevealed) return;
    const trackWidth = trackRef.current?.clientWidth || 280;
    if (dragX.get() >= trackWidth - 72) {
      ignite();
    } else {
      dragX.set(0);
    }
  };

  const flameOffsetX = config.flameOffset?.x ?? 0;
  const flameOffsetY = config.flameOffset?.y ?? 0;

  // Staggered reveal timing (about 2.5s total sequence after slide)
  const delayBase = shouldReduceMotion ? 0 : 0.45;
  const delayStep = shouldReduceMotion ? 0 : 0.32;

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className={`relative overflow-hidden bg-navy px-6 text-center text-ivory ${
        hasRevealed ? 'flex min-h-[100svh] flex-col justify-center py-6' : 'py-20'
      }`}
    >
      <ParallaxBg
        src={config.images.savedateBg}
        alt="Midnight starlight background"
        yPercent={-12}
        className="opacity-70"
      />
      <Sparkles density={28} />

      <Reveal className="relative z-20 mx-auto w-full max-w-[350px]">
        <div className="midnight-text-glow pointer-events-none absolute -inset-8 -z-10 blur-xl" />

        {/* BEFORE SLIDE: Slider on top */}
        {!hasRevealed && (
          <div className="select-none" style={{ userSelect: 'none' }}>
            <p className="label-marcellus text-[10px] tracking-[0.28em] text-champagne">
              Save The Date
            </p>
            <h2 className="mt-2 font-display text-2xl text-ivory">
              Slide to Light the Candle
            </h2>
            <p className="mt-1 font-body text-[17px] italic text-blush/90">
              Make a quiet wish and reveal the date
            </p>

            <div
              ref={trackRef}
              className="relative mx-auto mt-6 h-16 w-[280px] select-none touch-none rounded-full border border-champagne/45 bg-navy/65 px-2 backdrop-blur-md"
            >
              {/* Slide glow */}
              <motion.div
                style={{ opacity: glowOpacity }}
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-champagne/20 to-champagne/45"
              />

              {/* Label */}
              <span className="label-marcellus pointer-events-none absolute inset-0 flex select-none items-center justify-center pl-10 text-[9px] text-champagne/75">
                Slide &rarr;
              </span>

              {/* Target on the right (also clickable for accessibility) */}
              <button
                type="button"
                onClick={ignite}
                aria-label="Tap to light candle"
                className="absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 text-champagne"
              >
                <FlameIcon className="h-4 w-4 animate-pulse" />
              </button>

              {/* Draggable handle on the left (no separate tall candle) */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 216 }}
                dragElastic={0}
                dragMomentum={false}
                style={{ x: dragX, touchAction: 'none', willChange: 'transform' }}
                onDrag={handleDrag}
                onDragEnd={handleDragEnd}
                whileTap={{ scale: 1.05 }}
                className="absolute left-2 top-2 z-10 flex h-12 w-12 cursor-grab select-none items-center justify-center rounded-full border border-champagne/75 bg-gradient-to-br from-champagne/25 to-navy shadow-[0_0_16px_rgba(232,200,114,0.35)] active:cursor-grabbing"
              >
                <FlameIcon className="h-5 w-5 text-champagne" />
              </motion.div>
            </div>
          </div>
        )}

        {/* SINGLE CAKE WITH ONE CANDLE (dim before slide, full brightness + lit flame on slide) */}
        <div
          className={`relative mx-auto flex items-center justify-center transition-all duration-700 ${
            hasRevealed ? 'mt-0 w-32' : 'mt-6 w-52'
          }`}
        >
          {/* Warm radial glow expanding behind the cake when lit */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              isFlameLit
                ? { scale: 1.35, opacity: 0.9 }
                : hasRevealed
                ? { scale: 0.9, opacity: 0.2 }
                : { scale: 0.75, opacity: 0.1 }
            }
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="pointer-events-none absolute -inset-4 rounded-full blur-2xl"
            style={{
              willChange: 'transform, opacity',
              background:
                'radial-gradient(circle, rgba(255,213,107,0.52) 0%, rgba(201,162,75,0.22) 45%, rgba(21,38,94,0) 74%)',
            }}
          />

          {/* Floating cake container (exact 3:4 aspect ratio of cake-unlit.png) */}
          <motion.div
            animate={
              shouldReduceMotion
                ? { opacity: hasRevealed ? 1 : 0.8 }
                : {
                    y: [0, -6, 0],
                    opacity: hasRevealed ? 1 : 0.8,
                  }
            }
            transition={{
              y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.85, ease: 'easeOut' },
            }}
            onClick={hasRevealed ? handleToggleWish : undefined}
            className={`relative aspect-[3/4] w-full ${
              hasRevealed ? 'cursor-pointer' : ''
            }`}
            style={{ willChange: 'transform, opacity' }}
          >
            {/* <Flame /> positioned on the single candle wick */}
            {hasRevealed && (
              <Flame
                lit={isFlameLit}
                offsetX={flameOffsetX}
                offsetY={flameOffsetY}
                reducedMotion={shouldReduceMotion}
                onTap={(e?: unknown) => {
                  void e;
                  handleToggleWish();
                }}
              />
            )}

            {/* Smoke wisps when flame is blown out */}
            {wishMade &&
              !isFlameLit &&
              !shouldReduceMotion &&
              SMOKE_WISPS.map((wisp) => (
                <motion.div
                  key={`${smokeKey}-${wisp.id}`}
                  initial={{ x: 0, y: 0, scale: 0.6, opacity: 0.65 }}
                  animate={{
                    x: wisp.x,
                    y: wisp.y,
                    scale: 1.5,
                    opacity: 0,
                  }}
                  transition={{ duration: 1.35, delay: wisp.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute z-30 rounded-full bg-ivory/45 blur-[5px]"
                  style={{
                    left: `calc(50.84% + ${flameOffsetX}px)`,
                    top: `calc(1.5% + ${flameOffsetY - 12}px)`,
                    width: wisp.width,
                    height: wisp.height,
                    transform: 'translate(-50%, -100%)',
                    willChange: 'transform, opacity',
                  }}
                />
              ))}

            <SafeImage
              src={config.images.cakeUnlit}
              alt="Three-tier birthday cake with candle"
              className={`relative z-10 h-full w-full object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.6)] transition-all duration-700 ${
                hasRevealed ? 'saturate-100' : 'saturate-[0.8] brightness-90'
              }`}
            />
          </motion.div>
        </div>

        {/* Wish interaction hint / blown-out message */}
        {hasRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 2.1 }}
            className="min-h-[28px]"
          >
            {wishMade ? (
              <button
                type="button"
                onClick={handleToggleWish}
                className="group focus:outline-none"
              >
                <p className="font-script text-3xl leading-tight">
                  <GoldText variant="onDark">May all your wishes come true</GoldText>
                </p>
                <p className="label-marcellus mt-0.5 text-[9px] tracking-[0.22em] text-champagne/65">
                  Tap cake to relight
                </p>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleToggleWish}
                className="label-marcellus text-[10px] tracking-[0.24em] text-champagne/85 transition hover:text-champagne focus:outline-none"
              >
                Tap the flame to make a wish
              </button>
            )}
          </motion.div>
        )}

        {/* AFTER SLIDE: Staggered Luxury Date Block + Minimal Countdown + Gold Button */}
        {hasRevealed && (
          <div
            className="relative mt-2 rounded-[28px] bg-gradient-to-b from-white/[0.05] to-transparent px-5 py-5 shadow-[0_0_0_6px_rgba(232,200,114,0.05),0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm"
            style={{ backgroundImage: "url('/images/date-frame.png')", backgroundSize: '100% 100%' }}
          >
            {/* 1. "SAVE THE DATE" small label with ornament */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: delayBase, ease: 'easeOut' }}
              style={{ willChange: 'transform, opacity' }}
            >
              <p className="label-marcellus text-[10px] tracking-[0.32em] text-champagne">
                Save The Date
              </p>
              <OrnamentDivider variant="onDark" className="my-2" />
            </motion.div>

            {/* 2. Weekday in Marcellus, letter-spacing 0.5em, thin gold lines on both sides */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: delayBase + delayStep,
                ease: 'easeOut',
              }}
              className="mt-2 flex items-center gap-3"
              style={{ willChange: 'transform, opacity' }}
            >
              <span className="h-px flex-1 bg-champagne/45" />
              <span className="font-label text-[11px] uppercase tracking-[0.5em] text-ivory/95 pl-[0.5em]">
                {config.weekday.toUpperCase()}
              </span>
              <span className="h-px flex-1 bg-champagne/45" />
            </motion.div>

            {/* 3. Huge "20" (~96px DM Serif Display, gold foil) with "MARCH" left & "2027" right */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: delayBase + delayStep * 2,
                ease: 'easeOut',
              }}
              className="mt-2 flex items-center justify-center gap-3"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="flex flex-1 flex-col items-end">
                <span className="h-px w-full bg-champagne/40" />
                <span className="label-marcellus py-1.5 text-[11px] tracking-[0.28em] text-champagne">
                  {parsedDate.month}
                </span>
                <span className="h-px w-full bg-champagne/40" />
              </div>

              <span className="font-display text-[68px] leading-[0.9] tracking-tight">
                <GoldText variant="onDark">{parsedDate.day}</GoldText>
              </span>

              <div className="flex flex-1 flex-col items-start">
                <span className="h-px w-full bg-champagne/40" />
                <span className="label-marcellus py-1.5 text-[11px] tracking-[0.28em] text-champagne">
                  {parsedDate.year}
                </span>
                <span className="h-px w-full bg-champagne/40" />
              </div>
            </motion.div>

            {/* 4. One-line time & venue from config */}
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: delayBase + delayStep * 3,
                ease: 'easeOut',
              }}
              className="mt-3 px-1 text-center"
              style={{ willChange: 'transform, opacity' }}
            >
              <span className="label-marcellus block text-[11px] tracking-[0.3em] text-champagne">
                {config.timeLabel}
              </span>
              <span className="mt-1.5 block font-body text-[16px] italic leading-snug text-ivory/85">
                {config.venueFull}
              </span>
            </motion.p>

            {/* 5. Minimal luxury countdown (4 large gold-foil numerals separated by thin vertical gold hairlines) */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: delayBase + delayStep * 4,
                ease: 'easeOut',
              }}
              className="mt-4 border-t border-champagne/20 pt-4"
              style={{ willChange: 'transform, opacity' }}
            >
              {isPast ? (
                <p className="font-script text-5xl">
                  <GoldText variant="onDark">It&apos;s Party Time!</GoldText>
                </p>
              ) : (
                <div className="flex items-center justify-between">
                  <LuxuryDigit
                    value={days}
                    label="DAYS"
                    reducedMotion={shouldReduceMotion}
                  />
                  <span
                    aria-hidden="true"
                    className="h-9 w-px bg-champagne/35"
                  />
                  <LuxuryDigit
                    value={hours}
                    label="HOURS"
                    reducedMotion={shouldReduceMotion}
                  />
                  <span
                    aria-hidden="true"
                    className="h-9 w-px bg-champagne/35"
                  />
                  <LuxuryDigit
                    value={minutes}
                    label="MINS"
                    reducedMotion={shouldReduceMotion}
                  />
                  <span
                    aria-hidden="true"
                    className="h-9 w-px bg-champagne/35"
                  />
                  <LuxuryDigit
                    value={seconds}
                    label="SECS"
                    reducedMotion={shouldReduceMotion}
                  />
                </div>
              )}
            </motion.div>
          </div>
        )}
      </Reveal>
    </section>
  );
};

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { InviteConfig } from '../config/invite.config';
import { SafeImage } from './SafeImage';
import { Sparkles } from './Sparkles';
import { PetalsCanvas } from './PetalsCanvas';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { formatDisplayDate } from '../utils/inviteHelpers';

interface IntroSectionProps {
  config: InviteConfig;
  isActive: boolean;
}

const MINI_NAV = [
  { label: 'Story', href: '#birthday-girl' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
];

export const IntroSection: React.FC<IntroSectionProps> = ({
  config,
  isActive,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = isActive && !shouldReduceMotion;

  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return (params.get('guest') || '').trim();
  }, []);

  return (
    <section className="relative flex min-h-[844px] w-full flex-col items-center justify-between overflow-hidden bg-navy px-6 pt-14 pb-10 text-center">
      {/* 1) Arch settles in */}
      <motion.div
        initial={false}
        animate={
          canAnimate
            ? { scale: 1, opacity: 0.92 }
            : { scale: 1.04, opacity: 0.85 }
        }
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <SafeImage
          src={config.images.introBg}
          alt="Midnight navy ornate arch frame"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/25 to-navy/95" />

      {/* 7) Petals & stars fall after main reveal */}
      {isActive && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 2.1 }}
          className="pointer-events-none absolute inset-0 z-10"
        >
          <PetalsCanvas count={20} />
          <Sparkles density={30} />
        </motion.div>
      )}

      {/* 8) Small top mini-menu fades in last */}
      <motion.nav
        aria-label="Quick section navigation"
        initial={false}
        animate={
          isActive
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -8 }
        }
        transition={{ duration: 0.6, delay: canAnimate ? 2.35 : 0 }}
        className="relative z-30 flex items-center gap-4 pr-10"
      >
        {MINI_NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="label-marcellus text-[9px] text-champagne/85 transition hover:text-ivory"
          >
            {item.label}
          </a>
        ))}
      </motion.nav>

      {/* Center Editorial Content */}
      <div className="relative z-20 my-auto flex flex-col items-center px-2">
        <div className="midnight-text-glow pointer-events-none absolute -inset-8 -z-10 blur-xl" />

        {/* 2) Luxury seal monogram */}
        <motion.div
          initial={false}
          animate={
            isActive
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.85 }
          }
          transition={{ duration: 0.9, delay: canAnimate ? 0.3 : 0, ease: 'easeOut' }}
          className="relative flex h-24 w-24 items-center justify-center"
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(232,200,114,0.28),transparent_70%)] blur-md" />
          <SafeImage
            src="/images/r-monogram.png"
            alt="R monogram seal"
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(232,200,114,0.3)]"
          />
        </motion.div>

        {/* 3) Invitation copy + optional ?guest=Name personalization */}
        <motion.div
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(4px)' }
          }
          transition={{ duration: 0.7, delay: canAnimate ? 0.75 : 0 }}
          className="mt-5"
        >
          {guestName && (
            <p className="mb-1.5 font-display text-xl italic text-champagne">
              Dear {guestName},
            </p>
          )}
          <p className="label-marcellus text-[10px] text-champagne/90">
            Together with family and friends
          </p>
          <p className="mt-1 font-body text-[18px] italic text-ivory/90">
            You are cordially invited to celebrate
          </p>
        </motion.div>

        {/* 4) Name "Riya" slides up from blur to sharp in gold foil script */}
        <motion.h1
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 24, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.85, delay: canAnimate ? 1.15 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-script text-7xl leading-none drop-shadow-[0_6px_20px_rgba(0,0,0,0.65)]"
        >
          <GoldText variant="onDark">{config.firstName}</GoldText>
        </motion.h1>

        {/* 5) Giant "25" balloon floats in and settles with sparkle burst */}
        <motion.div
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 40, scale: 0.78 }
          }
          transition={{
            duration: 0.9,
            delay: canAnimate ? 1.5 : 0,
            type: 'spring',
            stiffness: 120,
            damping: 14,
          }}
          className="relative my-2 h-36 w-40"
        >
          {isActive && !shouldReduceMotion && (
            <motion.svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.25, 0.8], opacity: [0, 1, 0] }}
              transition={{ duration: 0.7, delay: 1.8 }}
              className="pointer-events-none absolute -top-2 right-2 z-20"
            >
              <path
                d="M22 2 L25 19 L42 22 L25 25 L22 42 L19 25 L2 22 L19 19 Z"
                fill="#FFF4D6"
              />
            </motion.svg>
          )}
          <SafeImage
            src={config.images.balloons25}
            alt={`Number ${config.age ?? 25} gold balloon`}
            className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.6)]"
          />
        </motion.div>

        {/* 6) "Birthday Celebration" line appears */}
        <motion.div
          initial={false}
          animate={
            isActive
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 12, filter: 'blur(4px)' }
          }
          transition={{ duration: 0.7, delay: canAnimate ? 1.85 : 0 }}
          className="flex flex-col items-center"
        >
          <p className="font-display text-2xl tracking-wide text-blush">
            Birthday Celebration
          </p>
          <OrnamentDivider variant="onDark" className="my-3" />
          <p className="label-marcellus text-[10px] text-champagne">
            {config.weekday} &bull; {formatDisplayDate(config.date)}
          </p>
          <p className="mt-1 font-body text-[17px] text-ivory/90">
            {config.venueFull}
          </p>
        </motion.div>
      </div>

      {/* 8) Scroll chevron fades in last */}
      <motion.a
        href="#birthday-girl"
        initial={false}
        animate={
          isActive
            ? canAnimate
              ? { opacity: 1, y: [0, 6, 0] }
              : { opacity: 1, y: 0 }
            : { opacity: 0 }
        }
        transition={
          canAnimate
            ? {
                opacity: { duration: 0.6, delay: 2.35 },
                y: { duration: 2.2, repeat: Infinity, delay: 2.6 },
              }
            : { duration: 0.3 }
        }
        aria-label="Scroll to The Birthday Girl"
        className="relative z-20 mt-2 inline-flex flex-col items-center text-champagne/85 hover:text-champagne"
      >
        <span className="label-marcellus text-[9px]">Scroll</span>
        <ChevronDown className="mt-0.5 h-4 w-4" />
      </motion.a>
    </section>
  );
};

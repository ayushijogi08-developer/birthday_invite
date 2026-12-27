import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { InviteConfig } from '../config/invite.config';
import { SafeImage } from './SafeImage';
import { ParallaxBg } from './ParallaxBg';
import { Sparkles } from './Sparkles';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { Reveal } from './Reveal';

interface BirthdayGirlSectionProps {
  config: InviteConfig;
}

export const BirthdayGirlSection: React.FC<BirthdayGirlSectionProps> = ({
  config,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="birthday-girl"
      className="relative overflow-hidden bg-navy px-6 py-20 text-center text-ivory"
    >
      {/* Full-bleed portrait-bg.jpg with parallax */}
      <ParallaxBg
        src={config.images.portraitBg}
        alt="Celebration backdrop"
        yPercent={-10}
        className="opacity-80"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/35 to-navy/90" />

      {/* Twinkling gold stars */}
      <Sparkles density={34} />

      <div className="relative z-20 mx-auto flex max-w-[340px] flex-col items-center">
        <Reveal>
          <p className="label-marcellus text-[10px] text-champagne">
            The Birthday Girl
          </p>
          <h2 className="mt-1 font-script text-5xl">
            <GoldText variant="onDark">{config.celebrant}</GoldText>
          </h2>
        </Reveal>

        {/* Cutout + Drifting Balloons */}
        <div className="relative mt-4 flex h-[360px] w-full items-end justify-center">
          {/* Drifting balloons behind her */}
          <motion.div
            initial={shouldReduceMotion ? false : { y: 60, opacity: 0 }}
            whileInView={{ y: -22, opacity: 0.92 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-6 right-2 z-10 h-56 w-44"
          >
            <SafeImage
              src={config.images.balloonsCluster}
              alt="Floating balloons"
              className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.4)]"
            />
          </motion.div>

          {/* Twinkling 4-point accent stars around her */}
          {!shouldReduceMotion && (
            <>
              <motion.svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#E8C872"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.15, 0.8] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="pointer-events-none absolute top-14 left-6 z-20"
              >
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
              </motion.svg>
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#FFF4D6"
                animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.75, 1.1, 0.75] }}
                transition={{ duration: 3.1, delay: 0.8, repeat: Infinity }}
                className="pointer-events-none absolute top-32 right-6 z-20"
              >
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
              </motion.svg>
            </>
          )}

          {/* Riya cutout entering from bottom with a soft bounce */}
          <motion.div
            initial={shouldReduceMotion ? false : { y: 70, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              type: 'spring',
              stiffness: 130,
              damping: 14,
              mass: 0.9,
            }}
            className="relative z-20 h-[340px] w-72"
          >
            <SafeImage
              src={config.images.riyaCutout}
              alt={config.celebrant}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]"
            />
          </motion.div>
        </div>

        {/* Italic Cormorant Garamond Quote */}
        <Reveal delay={0.15} className="relative mt-4 px-2">
          <div className="midnight-text-glow pointer-events-none absolute -inset-6 -z-10 blur-xl" />
          <OrnamentDivider variant="onDark" className="my-3" />
          <blockquote className="font-body text-xl italic leading-relaxed text-ivory/95">
            &ldquo;{config.quote}&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
};

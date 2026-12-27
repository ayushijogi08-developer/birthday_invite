import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { InviteConfig } from '../config/invite.config';
import { ParallaxBg } from './ParallaxBg';
import { GoldText } from './GoldText';
import { PetalsCanvas } from './PetalsCanvas';

interface FamilySectionProps {
  config: InviteConfig;
}

const CornerFloral: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 44 44"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none absolute text-antiqueGold ${className}`}
  >
    <path
      d="M4 40 C4 20 14 8 40 4"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path
      d="M12 24 C10 18 14 12 20 14 C18 20 15 22 12 24 Z"
      fill="#F4C6C0"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <path
      d="M24 12 C28 10 34 12 32 18 C28 17 25 15 24 12 Z"
      fill="#F2A7A0"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <circle cx="9" cy="9" r="2.2" fill="currentColor" />
  </svg>
);

export const FamilySection: React.FC<FamilySectionProps> = ({ config }) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.14,
      },
    },
  };

  const lineVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.35 } },
      }
    : {
        hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  return (
    <section
      id="family"
      className="relative overflow-hidden bg-ivory px-6 py-20 text-center text-ink"
    >
      <ParallaxBg
        src={config.images.familyBg}
        alt="Watercolor floral background"
        yPercent={-8}
        className="opacity-85"
      />
      <PetalsCanvas count={14} />

      {/* Thin gold border frame with corner florals & soft ivory glow */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-[336px] border border-antiqueGold/60 px-6 py-12"
      >
        <div className="ivory-text-glow pointer-events-none absolute -inset-4 -z-10 blur-xl" />

        <CornerFloral className="-top-2 -left-2" />
        <CornerFloral className="-top-2 -right-2 rotate-90" />
        <CornerFloral className="-bottom-2 -right-2 rotate-180" />
        <CornerFloral className="-bottom-2 -left-2 -rotate-90" />

        <motion.p
          variants={lineVariants}
          className="label-marcellus text-[10px] text-antiqueGold"
        >
          Cordially Hosted By
        </motion.p>

        <motion.h2
          variants={lineVariants}
          className="mt-2 font-script text-5xl leading-tight"
        >
          <GoldText variant="onLight">{config.hosts}</GoldText>
        </motion.h2>

        {/* "WITH LOVE" ornament divider */}
        <motion.div
          variants={lineVariants}
          className="my-5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-antiqueGold/65" />
          <span className="label-marcellus text-[9px] text-antiqueGold">
            WITH LOVE
          </span>
          <span className="h-px w-10 bg-antiqueGold/65" />
        </motion.div>

        <motion.p
          variants={lineVariants}
          className="font-display text-xl text-indigo"
        >
          {config.parents}
        </motion.p>

        <motion.p
          variants={lineVariants}
          className="mt-3 font-body text-[17px] italic leading-relaxed text-ink/85"
        >
          Request the honour of your presence to share in an evening of warmth,
          laughter, and celebration.
        </motion.p>
      </motion.div>
    </section>
  );
};

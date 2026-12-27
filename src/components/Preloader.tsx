import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { InviteConfig } from '../config/invite.config';
import { GoldText } from './GoldText';

interface PreloaderProps {
  config: InviteConfig;
  onReady: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ config, onReady }) => {
  const shouldReduceMotion = useReducedMotion();
  const monogram = (config.firstName || config.celebrant || 'R').charAt(0).toUpperCase();

  useEffect(() => {
    let cancelled = false;
    const urls = [
      config.images.coverBg,
      config.images.giftBaseOpen,
      config.images.giftLidPlain,
      config.images.ribbonLeft,
      config.images.ribbonRight,
      config.images.ribbonCutEnds,
      config.images.balloonsCluster,
      config.images.balloons25,
      config.images.heroBg,
      config.images.heroPortrait,
    ];

    const preloadOne = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(() => resolve());
          } else {
            resolve();
          }
        };
        img.onerror = () => resolve();
      });

    const minDelay = new Promise<void>((resolve) =>
      window.setTimeout(resolve, shouldReduceMotion ? 200 : 500)
    );

    Promise.all([Promise.all(urls.map(preloadOne)), minDelay]).then(() => {
      if (!cancelled) onReady();
    });

    return () => {
      cancelled = true;
    };
  }, [config, onReady, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col items-center justify-center bg-navy"
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-double border-champagne/80 shadow-[0_0_32px_rgba(232,200,114,0.18)]">
        <span className="font-display text-5xl leading-none">
          <GoldText variant="onDark">{monogram}</GoldText>
        </span>
      </div>
      <p className="label-marcellus mt-5 text-[10px] text-champagne/75">
        Preparing Invitation
      </p>
    </motion.div>
  );
};

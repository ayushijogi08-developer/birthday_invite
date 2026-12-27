import React from 'react';
import { MapPin, Share2 } from 'lucide-react';
import type { InviteConfig } from '../config/invite.config';
import { buildWhatsAppShareUrl } from '../utils/inviteHelpers';
import { ParallaxBg } from './ParallaxBg';
import { Reveal } from './Reveal';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { Sparkles } from './Sparkles';

interface ClosingSectionProps {
  config: InviteConfig;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({ config }) => {
  return (
    <footer className="relative overflow-hidden bg-navy px-6 pt-20 pb-16 text-center text-ivory">
      <ParallaxBg
        src={config.images.closingBg}
        alt="Ornate navy and gold closing frame"
        yPercent={-10}
        className="opacity-80"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/50 to-navy/90" />
      <Sparkles density={26} />

      <Reveal className="relative z-20 mx-auto max-w-[330px]">
        <div className="midnight-text-glow pointer-events-none absolute -inset-8 -z-10 blur-xl" />

        <h2 className="font-script text-6xl leading-none">
          <GoldText variant="onDark">Thank You</GoldText>
        </h2>

        <p className="mt-3 font-body text-[18px] italic leading-relaxed text-ivory/90">
          Your presence and warm blessings are the greatest gift we could ask for.
        </p>

        <OrnamentDivider variant="onDark" />

        <div className="mt-6 flex flex-col items-center gap-3">
          <a
            href={config.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label-marcellus flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-champagne/60 px-5 py-2.5 text-[10px] text-champagne transition hover:bg-champagne hover:text-navy"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open in Maps
          </a>
          <a
            href={buildWhatsAppShareUrl(config)}
            target="_blank"
            rel="noopener noreferrer"
            className="label-marcellus flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-champagne/60 px-5 py-2.5 text-[10px] text-champagne transition hover:bg-champagne hover:text-navy"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share on WhatsApp
          </a>
        </div>

        <div className="mt-10">
          <p className="font-script text-4xl text-blush">
            With love, {config.firstName}
          </p>
          <p className="label-marcellus mt-2 text-[10px] text-champagne/85">
            {config.hosts}
          </p>
        </div>
      </Reveal>
    </footer>
  );
};

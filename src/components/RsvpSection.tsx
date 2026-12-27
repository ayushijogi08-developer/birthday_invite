import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MessageCircle, Minus, Plus, Sparkles as SparklesIcon } from 'lucide-react';
import type { InviteConfig } from '../config/invite.config';
import { ParallaxBg } from './ParallaxBg';
import { Reveal } from './Reveal';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { Sparkles } from './Sparkles';
import { buildWhatsAppRsvpUrl } from '../utils/inviteHelpers';

interface RsvpSectionProps {
  config: InviteConfig;
  onCelebrate?: () => void;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  config,
  onCelebrate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestsCount, setGuestsCount] = useState(1);
  const [note, setNote] = useState('');
  const [submittedSparkle, setSubmittedSparkle] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSparkle(true);
    onCelebrate?.();
    window.setTimeout(() => setSubmittedSparkle(false), 1200);

    const url = buildWhatsAppRsvpUrl({
      phone: config.hostPhone,
      guestName,
      guestsCount,
      attending,
      note,
      config,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-navy px-6 py-20 text-ivory"
    >
      <ParallaxBg
        src={config.images.nightSky}
        alt="Starry night sky"
        yPercent={-12}
        className="opacity-65"
      />
      <Sparkles density={28} />

      <Reveal className="relative z-20 mx-auto max-w-[340px]">
        <div className="midnight-text-glow pointer-events-none absolute -inset-8 -z-10 blur-xl" />

        <div className="text-center">
          <p className="label-marcellus text-[10px] text-champagne">
            Kindly Reply
          </p>
          <h2 className="mt-2 font-display text-3xl text-ivory">
            <GoldText variant="onDark">RSVP</GoldText>
          </h2>
          <p className="mt-1 font-body text-[17px] text-blush/90">
            Please confirm by {config.rsvpDeadline}
          </p>
          <OrnamentDivider variant="onDark" />
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-6">
          <div>
            <label
              htmlFor="guestName"
              className="label-marcellus block text-[10px] text-champagne"
            >
              Your Name
            </label>
            <input
              id="guestName"
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Aarav Mehta"
              className="mt-1.5 w-full border-b border-champagne/45 bg-transparent px-1 py-2 font-body text-[18px] text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
            />
          </div>

          {/* Joyfully Accept / Regretfully Decline toggle */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setAttending('yes')}
              className={`label-marcellus rounded-full border px-3 py-2.5 text-[10px] transition ${
                attending === 'yes'
                  ? 'border-champagne bg-champagne text-navy shadow-[0_0_20px_rgba(232,200,114,0.35)]'
                  : 'border-champagne/35 bg-transparent text-ivory/80'
              }`}
            >
              Joyfully Accept
            </button>
            <button
              type="button"
              onClick={() => setAttending('no')}
              className={`label-marcellus rounded-full border px-3 py-2.5 text-[10px] transition ${
                attending === 'no'
                  ? 'border-coral bg-coral text-navy'
                  : 'border-champagne/35 bg-transparent text-ivory/80'
              }`}
            >
              Regretfully Decline
            </button>
          </div>

          {/* Number of guests stepper */}
          {attending === 'yes' && (
            <div className="flex items-center justify-between border-b border-champagne/30 pb-3">
              <span className="label-marcellus text-[10px] text-champagne">
                Number of Guests
              </span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setGuestsCount((c) => Math.max(1, c - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-champagne/50 text-champagne transition hover:bg-champagne/20"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center font-display text-2xl text-ivory">
                  {guestsCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setGuestsCount((c) => Math.min(10, c + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-champagne/50 text-champagne transition hover:bg-champagne/20"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="rsvpNote"
              className="label-marcellus block text-[10px] text-champagne"
            >
              Note (Optional)
            </label>
            <textarea
              id="rsvpNote"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`Leave a birthday wish for ${config.firstName}...`}
              className="mt-1.5 w-full border-b border-champagne/45 bg-transparent px-1 py-2 font-body text-[18px] text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
            />
          </div>

          <div className="relative">
            {/* Celebratory sparkle on submit */}
            <AnimatePresence>
              {submittedSparkle && !shouldReduceMotion && (
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1.4, opacity: [0, 1, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85 }}
                  className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-champagne"
                >
                  <SparklesIcon className="h-8 w-8" />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="label-marcellus flex w-full items-center justify-center gap-2 rounded-full border border-champagne/70 bg-gradient-to-r from-antiqueGold via-champagne to-antiqueGold px-5 py-3.5 text-[11px] font-semibold text-navy shadow-[0_10px_28px_rgba(232,200,114,0.3)] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm
            </button>
          </div>
        </form>
      </Reveal>
    </section>
  );
};

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Cake, Gift, Music, Sparkles as SparklesIcon, Wine } from 'lucide-react';
import type { EventIconType, InviteConfig } from '../config/invite.config';
import { SafeImage } from './SafeImage';
import { ParallaxBg } from './ParallaxBg';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { PetalsCanvas } from './PetalsCanvas';
import { Reveal } from './Reveal';

interface EventsSectionProps {
  config: InviteConfig;
}

function renderEventIcon(icon: EventIconType) {
  switch (icon) {
    case 'glass':
      return <Wine className="h-4 w-4 text-antiqueGold" />;
    case 'cake':
      return <Cake className="h-4 w-4 text-antiqueGold" />;
    case 'music':
      return <Music className="h-4 w-4 text-antiqueGold" />;
    case 'gift':
      return <Gift className="h-4 w-4 text-antiqueGold" />;
    default:
      return <SparklesIcon className="h-4 w-4 text-antiqueGold" />;
  }
}

const SwayingVine: React.FC<{ side: 'left' | 'right'; src: string }> = ({
  side,
  src,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isLeft = side === 'left';

  return (
    <motion.div
      aria-hidden="true"
      animate={
        shouldReduceMotion
          ? undefined
          : {
              rotate: isLeft ? [1.8, -1.8, 1.8] : [-1.8, 1.8, -1.8],
            }
      }
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        transformOrigin: isLeft ? 'top left' : 'top right',
      }}
      className={`pointer-events-none absolute top-8 z-0 h-[320px] w-20 opacity-60 ${
        isLeft ? '-left-3' : '-right-3'
      }`}
    >
      <SafeImage
        src={src}
        alt="Floral vine"
        className={`h-full w-full object-contain ${isLeft ? '-scale-x-100' : ''}`}
      />
    </motion.div>
  );
};

export const EventsSection: React.FC<EventsSectionProps> = ({ config }) => {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="schedule"
      className="relative overflow-hidden bg-ivory px-6 py-20 text-ink"
    >
      <ParallaxBg
        src={config.images.eventsBg}
        alt="Floral vine background"
        yPercent={-8}
        className="opacity-80"
      />
      <PetalsCanvas count={14} />

      <SwayingVine side="left" src={config.images.vineRight} />
      <SwayingVine side="right" src={config.images.vineRight} />

      <div className="relative z-20 mx-auto max-w-[340px]">
        <Reveal className="relative text-center">
          <div className="ivory-text-glow pointer-events-none absolute -inset-6 -z-10 blur-xl" />
          <p className="label-marcellus text-[10px] text-antiqueGold">
            Evening Itinerary
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink">
            <GoldText variant="onLight">Events &amp; Attire</GoldText>
          </h2>
          <OrnamentDivider variant="onLight" />
        </Reveal>

        {/* Vertical gold timeline: line + dots on the left, text on the right */}
        <div ref={timelineRef} className="relative mt-8 space-y-12 py-2 pl-14">
          {/* Background track line (centered on the dots: 20px from left) */}
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-5 w-px -translate-x-1/2 bg-antiqueGold/25"
          />
          {/* Scroll-drawn gold line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute top-5 bottom-5 left-5 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-antiqueGold via-champagne to-antiqueGold"
          />

          {config.events.map((ev, idx) => (
            <motion.div
              key={`${ev.title}-${idx}`}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: idx % 2 === 0 ? -30 : 30, filter: 'blur(4px)' }
              }
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-left"
            >
              {/* Glowing dot sits exactly on the line */}
              <div className="absolute -left-14 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-antiqueGold bg-ivory shadow-[0_0_18px_rgba(201,162,75,0.45)]">
                {renderEventIcon(ev.icon)}
              </div>

              <p className="label-marcellus pt-1 text-[11px] text-antiqueGold">
                {ev.time}
              </p>
              <h3 className="mt-0.5 font-display text-[22px] leading-tight text-indigo">
                {ev.title}
              </h3>
              {ev.description && (
                <p className="mt-1 font-body text-[17px] leading-snug text-ink/85">
                  {ev.description}
                </p>
              )}
              <p className="mt-1 font-body text-[15px] italic text-ink/70">
                {ev.venue}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dress Code with 4 colour swatches */}
        <Reveal className="relative mt-12 text-center">
          <div className="ivory-text-glow pointer-events-none absolute -inset-6 -z-10 blur-xl" />
          <OrnamentDivider variant="onLight" />
          <p className="label-marcellus text-[10px] text-antiqueGold">
            Dress Code
          </p>
          <p className="mt-1 font-script text-4xl text-indigo">
            {config.dressCode}
          </p>

          <div className="mt-5 grid grid-cols-4 gap-2">
            {config.dressSwatches.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  className="h-10 w-10 rounded-full border border-antiqueGold/75 shadow-md ring-2 ring-ivory"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-1.5 font-body text-[14px] leading-tight text-ink">
                  {swatch.name}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

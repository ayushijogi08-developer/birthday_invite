import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import type { GalleryItem, InviteConfig } from '../config/invite.config';
import { SafeImage } from './SafeImage';
import { ParallaxBg } from './ParallaxBg';
import { Reveal } from './Reveal';
import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';
import { Sparkles } from './Sparkles';

interface GallerySectionProps {
  config: InviteConfig;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ config }) => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const itemWidth = 244; // w-56 (224px) + gap-5 (20px)
    const idx = Math.round(el.scrollLeft / itemWidth);
    const clamped = Math.max(0, Math.min(config.gallery.length - 1, idx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const itemWidth = 244;
    el.scrollTo({
      left: index * itemWidth,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(index);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-navy py-20 text-ivory"
    >
      <ParallaxBg
        src={config.images.nightSky}
        alt="Starry backdrop"
        yPercent={-10}
        className="opacity-55"
      />
      <Sparkles density={22} />

      <Reveal className="relative z-20 px-6 text-center">
        <div className="midnight-text-glow pointer-events-none absolute -inset-6 -z-10 blur-xl" />
        <p className="label-marcellus text-[10px] text-champagne">
          Through The Years
        </p>
        <h2 className="mt-2 font-display text-3xl text-ivory">
          <GoldText variant="onDark">Memories Gallery</GoldText>
        </h2>
        <p className="mt-1 font-body text-[17px] italic text-blush/90">
          Swipe to explore &bull; Tap any portrait
        </p>
        <OrnamentDivider variant="onDark" />
      </Reveal>

      {/* Swipeable arch-shaped frames with thin gold borders */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar relative z-20 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-12 pb-3"
      >
        {config.gallery.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="w-56 shrink-0 snap-center text-center focus:outline-none"
          >
            <div className="h-72 w-full overflow-hidden rounded-t-full border border-champagne/60 shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
              <SafeImage
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="pt-3">
              {item.year && (
                <p className="label-marcellus text-[9px] text-champagne">
                  {item.year}
                </p>
              )}
              <p className="mt-0.5 font-display text-xl text-ivory">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Dots indicator */}
      <div
        role="tablist"
        aria-label="Gallery slide indicator"
        className="relative z-20 mt-4 flex items-center justify-center gap-2.5"
      >
        {config.gallery.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`View photo ${idx + 1}: ${item.caption}`}
              onClick={() => scrollToIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-6 bg-champagne shadow-[0_0_10px_rgba(232,200,114,0.65)]'
                  : 'w-2 bg-champagne/35 hover:bg-champagne/60'
              }`}
            />
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 mx-auto flex max-w-[430px] items-center justify-center bg-navy/92 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0, filter: 'blur(4px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full text-center"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 bg-navy/80 text-champagne backdrop-blur"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="h-[420px] w-full overflow-hidden rounded-t-full border border-champagne/60 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                <SafeImage
                  src={selected.src}
                  alt={selected.caption}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="pt-4">
                {selected.year && (
                  <p className="label-marcellus text-[10px] text-champagne">
                    {selected.year}
                  </p>
                )}
                <p className="mt-1 font-display text-2xl text-ivory">
                  {selected.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

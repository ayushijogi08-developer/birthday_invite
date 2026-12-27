import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicToggle: React.FC<MusicToggleProps> = ({
  isPlaying,
  onToggle,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      className="fixed top-4 right-4 sm:right-[calc(50%-198px)] z-40 flex h-10 w-10 items-center justify-center rounded-full border border-champagne/45 bg-navy/80 text-champagne shadow-lg backdrop-blur-md transition-colors hover:bg-indigo/90"
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 animate-pulse" />
      ) : (
        <VolumeX className="h-4 w-4 opacity-80" />
      )}
    </motion.button>
  );
};

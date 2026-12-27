import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { inviteConfig } from './config/invite.config';
import { useMusicPlayer } from './hooks/useMusicPlayer';
import { SafeImage } from './components/SafeImage';
import { Preloader } from './components/Preloader';
import {
  CoverAndOpening,
  type InvitePhase,
} from './components/CoverAndOpening';
import { MusicToggle } from './components/MusicToggle';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { IntroSection } from './components/IntroSection';
import { BirthdayGirlSection } from './components/BirthdayGirlSection';
import { FamilySection } from './components/FamilySection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { ClosingSection } from './components/ClosingSection';
import { SectionTransition } from './components/SectionTransition';

export function App() {
  const [phase, setPhase] = useState<InvitePhase>('preloading');
  const [isIrisRevealing, setIsIrisRevealing] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const { isAvailable, isPlaying, toggle, start } = useMusicPlayer(
    inviteConfig.musicFile
  );

  const triggerConfetti = useCallback(() => {
    setConfettiTrigger((c) => c + 1);
  }, []);

  const handlePreloadReady = useCallback(() => {
    setPhase((prev) => (prev === 'preloading' ? 'cover' : prev));
  }, []);

  const handleStartOpen = useCallback(() => {
    setIsIrisRevealing(false);
    setPhase('opening');
    void start();
  }, [start]);

  const handleStartIris = useCallback(() => {
    setIsIrisRevealing(true);
  }, []);

  const handleCompleteOpen = useCallback(() => {
    setIsIrisRevealing(false);
    setPhase('opened');
  }, []);

  const isOpened = phase === 'opened';

  return (
    <div className="relative flex min-h-screen w-full justify-center overflow-x-hidden bg-navy">
      {/* Blurred desktop side backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden sm:block"
      >
        <SafeImage
          src={inviteConfig.images.desktopBg}
          alt="Celebration ambient backdrop"
          className="h-full w-full scale-110 object-cover opacity-50 blur-2xl"
        />
        <div className="absolute inset-0 bg-navy/55" />
      </div>

      {/* Centered 430px phone-width invite column */}
      <main
        className={`relative z-10 min-h-screen w-full max-w-[430px] overflow-x-hidden bg-navy shadow-[0_0_80px_rgba(0,0,0,0.85)] sm:border-x sm:border-champagne/20 ${
          isOpened ? '' : 'max-h-screen overflow-y-hidden'
        }`}
      >
        <ConfettiCanvas trigger={confettiTrigger} />

        <AnimatePresence>
          {phase === 'preloading' && (
            <Preloader config={inviteConfig} onReady={handlePreloadReady} />
          )}
        </AnimatePresence>

        <CoverAndOpening
          config={inviteConfig}
          phase={phase}
          onStartOpen={handleStartOpen}
          onStartIris={handleStartIris}
          onCompleteOpen={handleCompleteOpen}
          onBurstConfetti={triggerConfetti}
        />

        {isAvailable && (phase === 'opening' || phase === 'opened') && (
          <MusicToggle isPlaying={isPlaying} onToggle={() => void toggle()} />
        )}

        {/* Rendered ONCE, behind the cover. The cover's own circular mask opens onto it (iris reveal). */}
        <IntroSection config={inviteConfig} isActive={isOpened || isIrisRevealing} />
        <BirthdayGirlSection config={inviteConfig} />

        <SectionTransition from="navy" to="ivory" />
        <FamilySection config={inviteConfig} />

        <SectionTransition from="ivory" to="navy" />
        <SaveTheDateSection config={inviteConfig} onCelebrate={triggerConfetti} />

        <SectionTransition from="navy" to="ivory" />
        <EventsSection config={inviteConfig} />

        <SectionTransition from="ivory" to="navy" />
        <GallerySection config={inviteConfig} />
        <ClosingSection config={inviteConfig} />
      </main>
    </div>
  );
}

export default App;

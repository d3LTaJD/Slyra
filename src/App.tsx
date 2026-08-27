import { useState, useEffect } from 'react';
import type { SceneId } from './types';
import { ChevronLeft } from 'lucide-react';
import { ExperienceCanvas } from './components/3d/ExperienceCanvas';
import { SoundControl } from './components/ui/SoundControl';
import { OrientationPrompt } from './components/ui/OrientationPrompt';
import { LoadingScene } from './scenes/LoadingScene';
import { IntroScene } from './scenes/IntroScene';
import { MagicalLetterScene } from './scenes/MagicalLetterScene';
import { CastleEntranceScene } from './scenes/CastleEntranceScene';
import { GreatHallScene } from './scenes/GreatHallScene';
import { RakhiCeremonyScene } from './scenes/RakhiCeremonyScene';
import { ChocolateScene } from './scenes/ChocolateScene';
import { GiftScene } from './scenes/GiftScene';
import { MemoryBookScene } from './scenes/MemoryBookScene';
import { ConstellationScene } from './scenes/ConstellationScene';
import { WishScene } from './scenes/WishScene';
import { FinalMessageScene } from './scenes/FinalMessageScene';
import { soundEngine } from './audio/SoundEngine';

export function App() {
  const [currentScene, setCurrentScene] = useState<SceneId>('LOADING');
  const [holdProgress, setHoldProgress] = useState(0);
  const [isRakhiTied, setIsRakhiTied] = useState(false);

  const sceneSequence: SceneId[] = [
    'LOADING',
    'INTRO',
    'MAGICAL_LETTER',
    'CASTLE_ENTRANCE',
    'GREAT_HALL',
    'RAKHI_CEREMONY',
    'CHOCOLATES',
    'MAGICAL_GIFT',
    'MEMORY_BOOK',
    'CONSTELLATION',
    'WISH',
    'FINAL_MESSAGE',
  ];

  // Play Harry Potter Hedwig's theme in a loop from INTRO through GREAT_HALL, pause during RAKHI_CEREMONY, and resume looping continuously from CHOCOLATES till the end!
  useEffect(() => {
    if (currentScene === 'RAKHI_CEREMONY') {
      soundEngine.stopTrack();
    } else if (currentScene !== 'LOADING') {
      soundEngine.playTrack('/assets/audio/harry_potter_hedwigs.mp3', true, 0.7);
    }
  }, [currentScene]);

  const handleBack = () => {
    const currentIndex = sceneSequence.indexOf(currentScene);
    if (currentIndex > 1) {
      soundEngine.playChime([783.99, 659.25, 523.25]);
      setCurrentScene(sceneSequence[currentIndex - 1]);
    }
  };

  const handleStarClick = (idx: number) => {
    soundEngine.playStarNote(idx);
  };

  const handleRestart = () => {
    setIsRakhiTied(false);
    setHoldProgress(0);
    soundEngine.playTrack('/assets/audio/harry_potter_hedwigs.mp3', true, 0.7);
    setCurrentScene('INTRO');
  };

  return (
    <main className="relative w-screen h-full h-[100dvh] max-h-[100dvh] overflow-hidden bg-black flex items-center justify-center">
      {/* Outer ambient glow & rich Hogwarts castle background for desktop & tablet displays */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/environments/castle-night.jpg"
          alt="Magical Hogwarts Surround"
          className="w-full h-full object-cover filter blur-[20px] opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-600/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-amber-500/15 rounded-full blur-[140px] animate-pulse" />
      </div>

      {/* Top Left Floating Back Button for Slyra */}
      {currentScene !== 'LOADING' && currentScene !== 'INTRO' && (
        <button
          onClick={handleBack}
          aria-label="Go to previous chapter"
          className="fixed top-3 left-3 z-50 p-2 rounded-full glass-panel border border-amber-400/40 text-amber-300 hover:border-amber-300 hover:text-amber-100 active:scale-95 transition-all shadow-lg flex items-center justify-center cursor-pointer group"
          title="Previous Scene"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* Floating Sound Audio Control at Top Right */}
      {currentScene !== 'LOADING' && <SoundControl />}

      {/* Landscape Orientation Hint for Mobile Devices */}
      <OrientationPrompt />

      {/* Mobile-First Frame */}
      <div className="relative w-full h-full h-[100dvh] max-h-[100dvh] max-w-[440px] shadow-2xl md:rounded-[40px] md:border md:border-emerald-500/20 overflow-hidden flex flex-col justify-between bg-black">
        
        {/* 3D React Three Fiber Experience Canvas */}
        <ExperienceCanvas
          currentScene={currentScene}
          holdProgress={holdProgress}
          isRakhiTied={isRakhiTied}
          onStarClick={handleStarClick}
        />

        {/* Scene Flow Router */}
        {currentScene === 'LOADING' && (
          <LoadingScene onStart={() => setCurrentScene('INTRO')} />
        )}

        {currentScene === 'INTRO' && (
          <IntroScene onEnter={() => setCurrentScene('MAGICAL_LETTER')} />
        )}

        {currentScene === 'MAGICAL_LETTER' && (
          <MagicalLetterScene onOpenCastle={() => setCurrentScene('CASTLE_ENTRANCE')} />
        )}

        {currentScene === 'CASTLE_ENTRANCE' && (
          <CastleEntranceScene onEnterHall={() => setCurrentScene('GREAT_HALL')} />
        )}

        {currentScene === 'GREAT_HALL' && (
          <GreatHallScene onSelectRakhi={() => setCurrentScene('RAKHI_CEREMONY')} />
        )}

        {currentScene === 'RAKHI_CEREMONY' && (
          <RakhiCeremonyScene
            onHoldProgress={(p) => {
              setHoldProgress(p);
              if (p >= 1.0) setIsRakhiTied(true);
            }}
            onCeremonyComplete={() => setCurrentScene('CHOCOLATES')}
          />
        )}

        {currentScene === 'CHOCOLATES' && (
          <ChocolateScene onNextGift={() => setCurrentScene('MAGICAL_GIFT')} />
        )}

        {currentScene === 'MAGICAL_GIFT' && (
          <GiftScene onOpenGift={() => setCurrentScene('MEMORY_BOOK')} />
        )}

        {currentScene === 'MEMORY_BOOK' && (
          <MemoryBookScene onFinishBook={() => setCurrentScene('CONSTELLATION')} />
        )}

        {currentScene === 'CONSTELLATION' && (
          <ConstellationScene onMakeWish={() => setCurrentScene('WISH')} />
        )}

        {currentScene === 'WISH' && (
          <WishScene onProceedToFinal={() => setCurrentScene('FINAL_MESSAGE')} />
        )}

        {currentScene === 'FINAL_MESSAGE' && (
          <FinalMessageScene onRestart={handleRestart} />
        )}
      </div>
    </main>
  );
}

export default App;

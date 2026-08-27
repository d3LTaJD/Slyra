import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface LoadingSceneProps {
  onStart: () => void;
}

export const LoadingScene: React.FC<LoadingSceneProps> = ({ onStart }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Preload key images in browser background
    const keyImages = [
      '/assets/environments/castle-night.jpg',
      '/assets/environments/great-hall.png',
      '/assets/ceremony/personal-rakhi-tie.png',
      '/assets/ceremony/stage3-tied.jpg',
      '/assets/objects/scroll-clean.jpg',
      '/assets/environments/constellation-sky.jpg',
      '/assets/objects/chocolate-box.jpg',
    ];
    keyImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsReady(true);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 8;
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  const handleBegin = () => {
    soundEngine.init();
    soundEngine.playChime([523.25, 659.25, 783.99, 1046.5]);
    onStart();
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-6 z-20 text-amber-100 select-none overflow-hidden">
      {/* Cinematic Midnight Hogwarts Castle Background with Slow Parallax Zoom */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/assets/environments/castle-night.jpg"
          alt="Midnight Hogwarts Castle"
          className="w-full h-full object-cover filter brightness-[0.7] contrast-110"
        />
        {/* Layered Rich Vignettes & Color Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-radial from-transparent via-emerald-950/25 to-black/90" />
      </motion.div>

      {/* Floating Stardust Embers & Candlelit Lights */}
      <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: '105%',
              x: `${10 + (i * 18) % 85}%`,
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              y: '-10%',
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.2, 0.8],
            }}
            transition={{
              duration: 7 + (i % 5),
              repeat: Infinity,
              delay: i * 0.7,
              ease: 'linear',
            }}
            className="absolute w-2 h-2 rounded-full bg-amber-300 blur-[1px] shadow-[0_0_10px_#ffd700]"
          />
        ))}
      </div>

      {/* Top Header Seal */}
      <div className="z-10 mt-8 flex flex-col items-center animate-fade-in">
        <span className="text-[11px] uppercase font-cinzel tracking-[0.3em] text-emerald-400 font-bold mb-1 drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]">
          THE HOGWARTS ENCHANTMENT
        </span>
        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
      </div>

      {/* Center Emblem & Story Opening with Rotating Rune Rings */}
      <div className="z-10 flex flex-col items-center max-w-xs text-center">
        <div className="relative mb-6 flex items-center justify-center">
          {/* Rotating Outer Rune Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute w-40 h-40 rounded-full border border-amber-400/30 border-dashed pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            className="absolute w-48 h-48 rounded-full border border-emerald-400/20 border-dotted pointer-events-none"
          />

          <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-amber-400/70 shadow-[0_0_35px_rgba(255,215,0,0.4)] animate-pulse z-10">
            <img
              src="/assets/ui/pwa-icon.jpg"
              alt="Hogwarts Seal Emblem"
              className="w-full h-full object-cover"
            />
          </div>
          <Sparkles className="absolute -top-3 -right-3 w-6 h-6 text-amber-300 animate-spin z-20" />
        </div>

        <h1 className="font-cinzel text-xl font-bold tracking-wider text-amber-200 mb-2 text-glow-gold">
          THE UNBREAKABLE THREAD
        </h1>
        <p className="font-cormorant italic text-base text-slate-200 mb-6 px-1 leading-relaxed drop-shadow-md">
          “Some stories begin with magic. Ours simply became magical along the way.”
        </p>

        {/* Progress bar */}
        {!isReady ? (
          <div className="w-full space-y-2">
            <div className="w-full h-1.5 bg-emerald-950/80 rounded-full overflow-hidden border border-emerald-800/60 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400 transition-all duration-200 shadow-[0_0_10px_rgba(255,215,0,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-cinzel text-[10px] tracking-wider text-emerald-300 font-medium">
              Searching the castle archives for a forgotten story... {progress}%
            </p>
          </div>
        ) : (
          <div className="space-y-3.5 animate-fade-in w-full">
            <div className="glass-panel py-1.5 px-3 rounded-full border border-amber-400/50 text-center shadow-lg bg-black/40 backdrop-blur-md">
              <p className="font-cinzel text-xs text-amber-200 font-bold tracking-wider text-glow-gold">
                ✦ A story belonging to Jeet & Slyra ✦
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-emerald-300 bg-emerald-950/60 px-3 py-1.5 rounded-full border border-emerald-500/40 backdrop-blur-sm shadow-md">
              <Volume2 className="w-4 h-4 animate-bounce" />
              <span>Turn sound on for the full experience</span>
            </div>

            <button
              onClick={handleBegin}
              className="w-full py-3.5 px-6 rounded-xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.7)] active:scale-95 transition-all cursor-pointer"
            >
              ENTER THE MAGIC →
            </button>
          </div>
        )}
      </div>

      {/* Footer message */}
      <div className="z-10 mb-4 text-center">
        <p className="font-cinzel text-[11px] tracking-widest text-emerald-300/90 font-bold uppercase drop-shadow-md">
          A little story of Jeet & Slyra
        </p>
      </div>
    </div>
  );
};

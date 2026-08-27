import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, KeyRound, ChevronRight } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface CastleEntranceSceneProps {
  onEnterHall: () => void;
}

export const CastleEntranceScene: React.FC<CastleEntranceSceneProps> = ({ onEnterHall }) => {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleTapDoors = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    soundEngine.playDoorOpen();
    soundEngine.playChime([440, 554.37, 659.25, 880]);

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate([40, 60, 80]);
      } catch {
        // ignore
      }
    }

    setTimeout(() => {
      onEnterHall();
    }, 1500);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 z-20 select-none overflow-hidden">
      {/* Background Doors Image */}
      <motion.div
        animate={{
          scale: isUnlocking ? 1.25 : 1.02,
          filter: isUnlocking ? 'brightness(1.3) contrast(1.1)' : 'brightness(0.95)',
        }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
        className="absolute inset-0 z-0 cursor-pointer"
        onClick={handleTapDoors}
      >
        <img
          src="/assets/environments/castle-doors.jpg"
          alt="Ancient Hogwarts Castle Entrance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </motion.div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 mt-6 text-center"
      >
        <span className="font-cinzel text-xs tracking-[0.3em] text-emerald-400 font-bold uppercase">
          THE ANCIENT GATES
        </span>
        <h2 className="font-cinzel text-xl font-bold text-amber-200 mt-1 text-glow-gold">
          THE GATES OF HOGWARTS
        </h2>
      </motion.div>

      {/* Center Interactive Pulse Overlay & Story */}
      <div
        onClick={handleTapDoors}
        className="z-10 my-auto flex flex-col items-center justify-center cursor-pointer group space-y-3"
      >
        <div className="glass-panel p-3.5 rounded-2xl border border-emerald-500/40 text-center max-w-xs space-y-1">
          <p className="font-cormorant italic text-[15px] text-slate-200 leading-snug">
            "The castle has opened only once tonight. Not for a student. Not for a wizard."
          </p>
          <p className="font-cormorant italic text-[15px] text-amber-200 font-semibold leading-snug">
            "But for a brother carrying a story that belongs to his sister."
          </p>
        </div>

        <div className="relative flex items-center justify-center pt-2">
          <div
            className={`w-24 h-24 rounded-full border border-emerald-400/50 flex items-center justify-center transition-all duration-500 ${
              isUnlocking
                ? 'scale-150 bg-emerald-400/30 blur-md'
                : 'bg-black/50 backdrop-blur-sm group-hover:scale-105 shadow-[0_0_30px_rgba(0,255,136,0.3)]'
            }`}
          >
            <KeyRound
              className={`w-9 h-9 transition-all ${
                isUnlocking
                  ? 'text-emerald-200 scale-125 animate-spin'
                  : 'text-emerald-400 animate-pulse'
              }`}
            />
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-amber-300 animate-spin" />
        </div>

        <p className="font-outfit text-xs text-emerald-200 text-center px-4 py-1 rounded-full glass-panel border border-emerald-500/40">
          Tap the glowing runes.
        </p>
      </div>

      {/* Bottom Button & Hint */}
      <div className="z-10 mb-6 max-w-xs mx-auto w-full space-y-2.5">
        <button
          onClick={handleTapDoors}
          className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.5)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>OPEN THE GATES</span>
          <ChevronRight className="w-4 h-4 text-emerald-950" />
        </button>

        <p className="text-center font-cinzel text-[10px] tracking-wider text-emerald-400/80 font-medium uppercase">
          Somewhere beyond these doors is something Jeet wanted Slyra to remember.
        </p>
      </div>
    </div>
  );
};

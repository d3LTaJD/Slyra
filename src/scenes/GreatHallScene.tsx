import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface GreatHallSceneProps {
  onSelectRakhi: () => void;
}

export const GreatHallScene: React.FC<GreatHallSceneProps> = ({ onSelectRakhi }) => {
  const handleRakhiTap = () => {
    soundEngine.playChime([523.25, 659.25, 783.99, 1046.5, 1318.51]);
    onSelectRakhi();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 pb-6 z-20 select-none overflow-hidden text-amber-100">
      {/* Background Great Hall Image with Built-in Dobby */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/great-hall.png"
          alt="Hogwarts Great Hall with Dobby"
          className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-105"
        />
        {/* Soft Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/30" />
      </div>

      {/* Top Header, Reflection Text Box & Dobby's Delivery Badge */}
      <div className="z-10 mt-3 md:mt-5 max-w-xs mx-auto w-full shrink-0 space-y-2 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="font-cinzel text-[10px] tracking-[0.3em] text-emerald-400 font-bold uppercase drop-shadow-md">
            WELCOME HOME
          </span>
          <h2 className="font-cinzel text-lg font-black text-amber-200 mt-0.5 text-glow-gold">
            THE GREAT HALL
          </h2>
        </motion.div>

        {/* Big Meaning Text Box Placed Above Dobby */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-panel p-2.5 rounded-2xl border border-amber-400/40 text-center space-y-1 shadow-[0_0_30px_rgba(0,0,0,0.85)] backdrop-blur-md w-full"
        >
          <p className="font-cormorant text-[13px] text-slate-200 italic leading-snug">
            “A tiny thread. Nothing extraordinary to anyone else.”
          </p>
          <p className="font-cormorant text-[13px] text-amber-200 font-semibold italic leading-snug">
            “But to Jeet, it was something precious — a reminder that Slyra was still his sister, no matter how many miles stood between them.”
          </p>
          <p className="font-cormorant text-[13px] text-emerald-200 font-bold italic leading-snug">
            “A little thread. A lasting promise. A beautiful proof of the family they found in each other.”
          </p>
        </motion.div>

        {/* Dobby's Delivery Badge - Positioned Right Below the Text Box */}
        <motion.div
          onClick={handleRakhiTap}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="cursor-pointer bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-400/80 shadow-[0_0_25px_rgba(255,215,0,0.6)] flex items-center gap-2 hover:border-amber-300 active:scale-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
          <span className="font-cinzel text-xs font-bold text-amber-200 tracking-wider uppercase text-glow-gold">
            DOBBY'S DELIVERY ✨
          </span>
        </motion.div>
      </div>

      {/* Center Interactive Hotspot over Dobby & The Rakhi */}
      <div 
        onClick={handleRakhiTap}
        className="z-10 my-auto flex flex-col items-center justify-center max-w-sm mx-auto w-full flex-1 min-h-0 cursor-pointer group"
      >
        {/* Subtle Floating Sparkles around Dobby and the Rakhi Thread */}
        <div className="relative w-full h-full flex items-center justify-center">
          <Sparkles className="absolute top-1/4 left-1/4 w-5 h-5 text-amber-300 animate-spin pointer-events-none" />
          <Sparkles className="absolute bottom-1/3 right-1/4 w-4 h-4 text-emerald-400 animate-pulse pointer-events-none" />
          <Sparkles className="absolute top-1/2 right-1/3 w-3.5 h-3.5 text-amber-200 animate-bounce pointer-events-none" />
        </div>
      </div>

      {/* Bottom Button */}
      <div className="z-10 mb-4 max-w-xs mx-auto w-full shrink-0">
        <button
          onClick={handleRakhiTap}
          className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>APPROACH THE THREAD →</span>
          <ChevronRight className="w-4 h-4 text-emerald-950" />
        </button>
      </div>
    </div>
  );
};

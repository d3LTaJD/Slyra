import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface IntroSceneProps {
  onEnter: () => void;
}

export const IntroScene: React.FC<IntroSceneProps> = ({ onEnter }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 600);
    const t2 = setTimeout(() => setStep(2), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleClick = () => {
    soundEngine.playChime([659.25, 783.99, 1046.5, 1318.51]);
    onEnter();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 z-20 select-none overflow-hidden">
      {/* Background Castle Image with Parallax Drift */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/environments/castle-night.jpg"
          alt="Magical Castle at Midnight"
          className="w-full h-full object-cover scale-105 animate-pulse-slow filter brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>

      {/* Top Badge: THE CASTLE REMEMBERS */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 mt-6 flex justify-center"
      >
        <div className="glass-panel py-1.5 px-5 rounded-full border border-emerald-500/40 flex items-center gap-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
          <span className="font-cinzel text-xs tracking-widest text-amber-200 font-bold uppercase">
            THE CASTLE REMEMBERS
          </span>
        </div>
      </motion.div>

      {/* Center Cinematic Storytelling */}
      <div className="z-10 flex flex-col items-center text-center max-w-sm mx-auto my-auto space-y-4">
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-2"
          >
            <h1 className="font-cinzel text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 text-glow-gold">
              WELCOME BACK, SLYRA
            </h1>
            <p className="font-cormorant text-base text-slate-200 leading-relaxed italic px-2">
              "Hogwarts has many stories hidden within its walls. Stories of friendships, adventures, and people who met once and somehow became family."
            </p>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, type: 'spring' }}
            className="glass-panel p-4 rounded-2xl border border-emerald-500/40 space-y-2"
          >
            <p className="font-cinzel text-xs text-amber-300 font-bold tracking-wider">
              ✦ The Story of Jeet & Slyra ✦
            </p>
            <p className="font-cormorant italic text-[15px] text-emerald-100 leading-relaxed">
              "They were not born as brother and sister. But somewhere between the conversations, the teasing, the stupid moments, the memories... they became one."
            </p>
          </motion.div>
        )}
      </div>

      {/* Bottom CTA Button */}
      <div className="z-10 mb-8 max-w-xs mx-auto w-full">
        {step >= 2 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onClick={handleClick}
            className="group w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-black bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>FOLLOW THE STORY →</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

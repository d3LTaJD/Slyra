import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Star, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../audio/SoundEngine';

interface FinalMessageSceneProps {
  onRestart: () => void;
}

export const FinalMessageScene: React.FC<FinalMessageSceneProps> = ({ onRestart }) => {
  const [showStarsOnly, setShowStarsOnly] = useState(false);

  const handleShowStars = () => {
    soundEngine.playChime([523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]);
    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ffd700', '#00ff88', '#ffffff', '#ff4466', '#00d4ff'],
      });
    } catch {
      // ignore
    }
    setShowStarsOnly(true);
  };

  const handleFullRestart = () => {
    soundEngine.playChime([659.25, 783.99, 1046.5]);
    onRestart();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 pb-6 z-20 select-none overflow-hidden bg-gradient-to-b from-[#050711] via-[#07150e] to-black text-amber-100">
      {/* Background Starry Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/constellation-sky.jpg"
          alt="Night Sky"
          className="w-full h-full object-cover filter brightness-90 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/85" />
      </div>

      <AnimatePresence mode="wait">
        {!showStarsOnly ? (
          /* Step 1: Authentic Warm Vintage Parchment Letter */
          <motion.div
            key="letter-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full h-full flex flex-col justify-between"
          >
            {/* Top Header */}
            <div className="z-10 mt-1 text-center shrink-0">
              <span className="font-cinzel text-[10px] tracking-[0.3em] text-emerald-400 font-bold uppercase drop-shadow-[0_0_8px_rgba(0,255,136,0.5)]">
                UNTIL THAT DAY...
              </span>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent mx-auto mt-0.5" />
            </div>

            {/* Center Realistic Vintage Parchment Scroll */}
            <div className="z-10 my-auto flex flex-col items-center justify-center max-w-sm mx-auto w-full flex-1 min-h-0 py-1">
              <div className="relative w-full h-[440px] xs:h-[470px] max-h-[58vh] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.95)] flex flex-col">
                
                {/* Background Realistic Parchment - Bright, Warm & Opaque */}
                <img
                  src="/assets/objects/scroll-clean.jpg"
                  alt="Ancient Hogwarts Parchment Letter"
                  className="absolute inset-0 w-full h-full object-fill filter contrast-115 brightness-[1.12] sepia-[0.22] saturate-[1.25]"
                />

                {/* Subtle warm cream backlight behind text for crystal-clear readability */}
                <div className="absolute inset-x-6 inset-y-7 bg-gradient-to-b from-amber-100/30 via-amber-50/20 to-amber-100/30 rounded-xl pointer-events-none blur-[1px]" />

                {/* Letter Content Layered on Parchment with generous padding inside torn borders */}
                <div className="relative z-10 px-8 py-5 overflow-y-auto flex-1 custom-scrollbar text-center flex flex-col justify-between">
                  
                  {/* Top Seal & Heading */}
                  <div className="pt-0.5 space-y-1">
                    <div className="inline-flex p-1 rounded-full bg-gradient-to-br from-red-800 via-red-950 to-black border border-red-500/80 shadow-md">
                      <Heart className="w-3.5 h-3.5 text-pink-300 fill-pink-400 animate-pulse" />
                    </div>
                    <h2 className="font-cinzel text-[14.5px] font-black text-[#2a1606] tracking-wide text-center drop-shadow-sm">
                      HAPPY RAKSHA BANDHAN, DIDI 💗
                    </h2>
                  </div>

                  {/* Letter Body in Rich Ancient Calligraphy Ink with Clear Breathing Room */}
                  <div className="space-y-2 font-cormorant text-[14.5px] leading-relaxed text-[#221203] text-left border-y border-[#5c3814]/30 py-2 font-semibold">
                    <p className="leading-snug">
                      I know this little castle can't replace actually being there.
                    </p>
                    <p className="leading-snug">
                      But I wanted to give you something that would remind you that somewhere, in another city, your brother was thinking about you.
                    </p>
                    
                    {/* Emotional Centerpiece */}
                    <div className="py-0.5 text-center">
                      <p className="font-cinzel font-black text-[#190901] text-[15.5px] tracking-wide">
                        I missed you.
                      </p>
                    </div>

                    <p className="italic text-[#361e08] leading-snug">
                      I miss you sometimes more than I know how to say.
                    </p>
                    
                    {/* Semi-Transparent Narrower Green Quote Box */}
                    <div className="mx-auto max-w-[270px] p-2 rounded-xl bg-emerald-950/20 border border-emerald-800/45 shadow-sm text-center my-1">
                      <p className="font-cormorant italic text-[13px] text-[#0d3b1e] font-bold leading-relaxed">
                        “Because some people aren't meant to remain just a memory. They're meant to be part of the next chapter too.”
                      </p>
                    </div>
                    
                    <p className="font-bold text-[#1e0d02] pt-0.5">
                      Until we meet again, Slyra.
                    </p>
                  </div>

                  {/* Sign-off in Calligraphy */}
                  <div className="text-right pt-0.5 pr-2">
                    <p className="font-cormorant italic text-xs text-[#4b2b10] font-bold">Your brother,</p>
                    <span className="font-cinzel font-black text-base text-[#241305] tracking-wide">
                      JEET 💗
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="z-10 mb-4 max-w-xs mx-auto w-full shrink-0">
              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                onClick={handleShowStars}
                className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-950" />
                <span>KEEP THIS MEMORY ✨</span>
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Step 2: Minimal Star Sky Ending */
          <motion.div
            key="stars-ending"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0 }}
            className="w-full h-full flex flex-col justify-between items-center text-center py-8"
          >
            <div className="mt-6">
              <Star className="w-8 h-8 text-amber-300 fill-amber-300 animate-spin mx-auto" />
            </div>

            <div className="my-auto space-y-5">
              <div className="space-y-2">
                <h2 className="font-cinzel text-2xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-cyan-200 text-glow-gold">
                  ONE THREAD.
                </h2>
                <h2 className="font-cinzel text-2xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-emerald-200 to-amber-200 text-glow-sapphire">
                  TWO CITIES.
                </h2>
                <h2 className="font-cinzel text-2xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-amber-300 text-glow-gold">
                  STILL FAMILY.
                </h2>
              </div>

              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />

              <p className="font-cormorant italic text-xl text-emerald-200">
                “Until we meet again.” ✨
              </p>
            </div>

            <div className="mb-2 w-full max-w-xs">
              <button
                onClick={handleFullRestart}
                className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-xs tracking-widest text-slate-300 glass-panel border border-slate-700 hover:border-amber-400 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RELIVE OUR STORY ✦</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../audio/SoundEngine';

interface WishSceneProps {
  onProceedToFinal: () => void;
}

export const WishScene: React.FC<WishSceneProps> = ({ onProceedToFinal }) => {
  const [wishGranted, setWishGranted] = useState(false);

  const handleStarTouch = () => {
    if (wishGranted) return;
    setWishGranted(true);
    soundEngine.playRakhiBurst();
    soundEngine.playChime([659.25, 783.99, 1046.5, 1318.51, 1567.98]);

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate([60, 40, 80]);
      } catch {
        // ignore
      }
    }

    try {
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#ffd700', '#00ff88', '#64b5f6', '#ff4466', '#ffffff'],
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 z-20 select-none overflow-hidden">
      {/* Background Cosmic Sky */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/constellation-sky.jpg"
          alt="Cosmic Starfield"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Top Header */}
      <div className="z-20 mt-6 text-center">
        <span className="font-cinzel text-xs tracking-[0.3em] text-cyan-300 font-bold uppercase">
          MAKE A WISH
        </span>
        <h2 className="font-cinzel text-xl font-black text-amber-200 mt-1 text-glow-sapphire">
          FOR SLYRA
        </h2>
      </div>

      {/* Center Interactive Star & Result */}
      <div className="z-20 my-auto flex flex-col items-center justify-center text-center max-w-sm mx-auto w-full">
        {!wishGranted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4 flex flex-col items-center"
          >
            {/* Interactive Glowing Touch Star */}
            <div
              onClick={handleStarTouch}
              className="relative w-28 h-28 rounded-full glass-panel border-2 border-cyan-400/60 flex items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-[0_0_40px_rgba(0,255,255,0.4)] group"
            >
              <div className="absolute -inset-3 bg-gradient-to-r from-amber-400/30 to-cyan-400/30 rounded-full blur-xl animate-pulse" />
              <Star className="w-14 h-14 text-amber-300 fill-amber-300 animate-pulse group-hover:scale-110 transition-transform" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-cyan-300 animate-spin" />
            </div>

            {/* Tap Instruction Pill */}
            <div 
              onClick={handleStarTouch}
              className="glass-panel py-1.5 px-4 rounded-full border border-cyan-400/40 cursor-pointer active:scale-95 transition-all shadow-md animate-bounce"
            >
              <span className="font-cinzel text-xs font-bold text-cyan-200 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                TAP STAR TO MAKE A WISH ✨
              </span>
            </div>

            {/* Story Text */}
            <div className="space-y-2 max-w-xs text-center px-2">
              <p className="font-cormorant italic text-[15px] text-slate-200">
                "Slyra, don't wish for anything impossible. Just wish for something simple."
              </p>
              <div className="glass-panel p-3 rounded-xl border border-cyan-400/30 space-y-1">
                <p className="font-cormorant italic text-[14px] text-cyan-100">
                  "A day when we meet again. No rushing. No “I have to leave soon.” No distance. Just enough time to make another memory."
                </p>
                <p className="font-cinzel text-[11px] text-amber-300 font-bold tracking-wider pt-1">
                  — I think that's the wish I'd make.
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, type: 'spring' }}
            className="glass-panel-gold p-6 rounded-3xl border border-amber-400/60 shadow-[0_0_50px_rgba(255,215,0,0.5)] space-y-3 w-full text-center"
          >
            <div className="inline-flex p-3 rounded-full bg-emerald-950/80 border border-emerald-400">
              <Star className="w-8 h-8 text-amber-300 fill-amber-300 animate-spin" />
            </div>

            <div>
              <h3 className="font-cinzel text-2xl font-black text-amber-200 text-glow-gold">
                WISH SENT ✨
              </h3>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="z-20 mb-6 pb-2 max-w-xs mx-auto w-full shrink-0">
        {wishGranted && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onProceedToFinal}
            className="w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>SEND THE WISH ✦</span>
            <ChevronRight className="w-4 h-4 text-emerald-950" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

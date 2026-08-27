import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface ConstellationSceneProps {
  onMakeWish: () => void;
}

export const ConstellationScene: React.FC<ConstellationSceneProps> = ({ onMakeWish }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setStep(1);
      soundEngine.playStarNote(0);
    }, 600);

    const t2 = setTimeout(() => {
      setStep(2);
      soundEngine.playStarNote(2);
    }, 2200);

    const t3 = setTimeout(() => {
      setStep(3);
      soundEngine.playStarNote(4);
    }, 4200);

    const t4 = setTimeout(() => {
      setStep(4);
      soundEngine.playChime([523.25, 659.25, 783.99, 1046.5, 1318.51]);
    }, 6200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleProceed = () => {
    soundEngine.playChime([880, 1046.5, 1318.51]);
    onMakeWish();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 z-20 select-none overflow-hidden text-amber-100">
      {/* Background Deep Cosmic Stars */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/constellation-sky.jpg"
          alt="Cosmic Night Sky"
          className="w-full h-full object-cover animate-pulse-slow filter brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85" />
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 mt-6 text-center shrink-0"
      >
        <span className="font-cinzel text-xs tracking-[0.3em] text-cyan-300 font-bold uppercase drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]">
          THE SAME SKY
        </span>
        <h2 className="font-cinzel text-2xl font-black text-amber-200 mt-1 text-glow-gold">
          JEET & SLYRA
        </h2>
      </motion.div>

      {/* Center Emotional Dialogue */}
      <div className="z-10 my-auto flex flex-col items-center text-center max-w-sm mx-auto space-y-3.5 pt-2 flex-1 min-h-0 justify-center max-h-[60vh] overflow-y-auto">
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-0.5"
          >
            <p className="font-cinzel text-xs text-slate-300 tracking-widest uppercase font-semibold">TWO CITIES.</p>
            <p className="font-cinzel text-xs text-slate-300 tracking-widest uppercase font-semibold">TWO DIFFERENT LIVES.</p>
            <p className="font-cinzel text-sm text-cyan-300 font-black tracking-widest uppercase text-glow-sapphire">
              STILL UNDER THE SAME SKY.
            </p>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-cormorant italic text-[15.5px] text-slate-200 leading-relaxed font-medium"
          >
            “Sometimes I look at the distance between us and wonder how someone can feel so close, yet be so far away.”
          </motion.p>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1.5"
          >
            <p className="font-cormorant italic text-[17px] text-amber-200 font-bold leading-relaxed">
              “I missed you.”
            </p>
            <p className="font-cormorant italic text-[15px] text-emerald-200 font-semibold leading-relaxed">
              “And I still hope for the day when distance becomes nothing more than a memory.”
            </p>
          </motion.div>
        )}

        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-3.5 rounded-2xl border border-emerald-400/50 bg-emerald-950/40 shadow-[0_0_30px_rgba(0,255,136,0.3)] space-y-1.5 w-full"
          >
            <p className="font-cinzel text-[11px] text-amber-300 font-bold tracking-wider uppercase">
              ONE DAY. ONE RANDOM PLAN.
            </p>
            <p className="font-cormorant italic text-base text-emerald-100 font-bold">
              “Come on, let's go.”
            </p>
            <p className="font-cinzel text-[10.5px] font-black text-amber-200 tracking-wider text-glow-gold pt-0.5">
              ✦ AND FOR A LITTLE WHILE, THERE WILL BE NO DISTANCE BETWEEN US. ✦
            </p>
          </motion.div>
        )}
      </div>

      {/* Bottom Wish Button */}
      <div className="z-10 mb-5 max-w-xs mx-auto w-full shrink-0">
        {step >= 4 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={handleProceed}
            className="w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-950" />
            <span>✦ WISH FOR THAT DAY ✦</span>
            <Star className="w-4 h-4 text-emerald-950 fill-emerald-950" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

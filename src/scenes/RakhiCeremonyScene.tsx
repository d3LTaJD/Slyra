import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { HoldButton } from '../components/ui/HoldButton';
import { InteractiveTyingHands } from '../components/ui/InteractiveTyingHands';
import { soundEngine } from '../audio/SoundEngine';

interface RakhiCeremonySceneProps {
  onHoldProgress: (progress: number) => void;
  onCeremonyComplete: () => void;
}

export const RakhiCeremonyScene: React.FC<RakhiCeremonySceneProps> = ({
  onHoldProgress,
  onCeremonyComplete,
}) => {
  const [isTied, setIsTied] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);

  const handleProgress = (p: number) => {
    setCurrentProgress(p);
    onHoldProgress(p);
  };

  const handleComplete = () => {
    setIsTied(true);
    setCurrentProgress(1.0);
    onHoldProgress(1.0);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#ffd700', '#00ff88', '#ffffff', '#ff4466', '#ffa500'],
      });
    } catch {
      // ignore
    }
  };

  const handleNext = () => {
    soundEngine.playChime([783.99, 987.77, 1174.66, 1318.51, 1567.98]);
    onCeremonyComplete();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 pb-6 z-20 select-none overflow-hidden bg-gradient-to-b from-[#050711] via-[#07150e] to-black text-amber-100">
      {/* Background Ceremony Altar Radial Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header */}
      <div className="z-10 mt-1 text-center shrink-0">
        <span className="font-cinzel text-[9px] tracking-[0.25em] text-emerald-400 font-bold uppercase">
          THE MOMENT THAT SHOULD HAVE BEEN REAL
        </span>
        <h2 className="font-cinzel text-lg font-bold text-amber-200 mt-0.5 text-glow-gold">
          THE SACRED THREAD
        </h2>
        <p className="font-cormorant italic text-xs text-amber-100/90 mt-0.5">
          "Slyra sat across from Jeet. For a moment, the distance disappeared."
        </p>
      </div>

      {/* Center 2-Hand Interactive Tying Space */}
      <div className="z-10 my-auto flex flex-col items-center justify-center text-center max-w-sm mx-auto w-full flex-1 min-h-0">
        
        {/* Animated Hogwarts Portrait */}
        <InteractiveTyingHands
          progress={currentProgress}
          isTied={isTied}
        />

        <AnimatePresence mode="wait">
          {!isTied ? (
            /* Hold Area with stage3-tied.jpg Background Below Image */
            <motion.div
              key="instructions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full mt-2 rounded-2xl overflow-hidden border border-amber-500/50 shadow-2xl"
            >
              {/* Background stage3-tied.jpg Realistic Tying Hands Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/assets/ceremony/stage3-tied.jpg"
                  alt="Sacred Hands Tying Rakhi"
                  className="w-full h-full object-cover object-left filter brightness-[0.75] contrast-110"
                />
                {/* Soft gradient darker on the right side for the hold button */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/40 to-black/85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60" />
              </div>

              {/* Foreground Content with Hold Button Shifted to Right */}
              <div className="relative z-10 p-3 flex flex-col space-y-2">
                <div className="glass-panel py-1 px-3 rounded-full border border-emerald-500/40 max-w-xs mx-auto text-center">
                  <p className="font-cormorant italic text-xs text-emerald-200">
                    "No calls. No messages. No screens. Just brother and sister."
                  </p>
                </div>

                {/* Left Hands Showcase + Right Hold Button Layout */}
                <div className="flex items-center justify-end px-2 pt-1">
                  {/* Right Side: Hold Button Component */}
                  <div className="flex justify-end shrink-0">
                    <HoldButton
                      onComplete={handleComplete}
                      onProgressUpdate={handleProgress}
                      label="HOLD TO TIE"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Ceremony Completed Triumph Card */
            <motion.div
              key="completed-card"
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: 'spring' }}
              className="glass-panel-gold p-4 rounded-2xl border border-amber-400/60 shadow-[0_0_40px_rgba(255,215,0,0.4)] space-y-2 text-center w-full mt-2 max-h-[38vh] overflow-y-auto"
            >
              <div className="inline-flex p-1.5 rounded-full bg-emerald-950/80 border border-emerald-400">
                <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
              </div>

              <div>
                <h3 className="font-cinzel text-lg font-black text-amber-200 text-glow-gold">
                  RAKHI TIED ✨
                </h3>
                <p className="font-cormorant italic text-xs text-emerald-200 mt-0.5 leading-relaxed">
                  "There are some moments you wish you could keep forever. This is one of them."
                </p>
              </div>

              <div className="border-y border-amber-500/20 py-1.5 space-y-0.5">
                <p className="font-cormorant text-xs text-slate-200 italic">
                  "I wish this wasn't just a little animation on a screen."
                </p>
                <p className="font-cormorant text-xs text-amber-200 font-semibold italic">
                  "I wish I was actually sitting there."
                </p>
              </div>

              <div className="pt-0.5">
                <p className="font-cinzel text-xs font-bold text-amber-100">
                  Maybe next time. ❤️
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Button when Tied */}
      <div className="z-10 mb-1 max-w-xs mx-auto w-full shrink-0">
        {isTied && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={handleNext}
            className="w-full py-3.5 px-5 rounded-2xl font-cinzel font-bold text-xs tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>FOLLOW THE STORY →</span>
            <ChevronRight className="w-4 h-4 text-emerald-950 shrink-0" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

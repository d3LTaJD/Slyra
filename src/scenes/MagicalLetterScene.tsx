import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { soundEngine } from '../audio/SoundEngine';

interface MagicalLetterSceneProps {
  onOpenCastle: () => void;
}

export const MagicalLetterScene: React.FC<MagicalLetterSceneProps> = ({ onOpenCastle }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      soundEngine.playPageFlip();
      soundEngine.playChime([783.99, 987.77, 1174.66, 1567.98]);
    }
  };

  const handleProceed = () => {
    soundEngine.playDoorOpen();
    onOpenCastle();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 pb-3 z-20 select-none overflow-hidden text-amber-100">
      {/* Background Castle Chamber with Soft Candlelit Fog */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/castle-night.jpg"
          alt="Midnight Castle Atmosphere"
          className="w-full h-full object-cover filter brightness-[0.55] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-radial from-emerald-950/20 via-transparent to-black/90" />
      </div>

      {/* Floating Stardust Embers */}
      <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '105%', x: `${15 + (i * 20) % 75}%`, opacity: 0 }}
            animate={{ y: '-5%', opacity: [0, 0.7, 0] }}
            transition={{ duration: 8 + (i % 4), repeat: Infinity, delay: i * 0.8 }}
            className="absolute w-1.5 h-1.5 rounded-full bg-amber-300 blur-[1px] shadow-[0_0_8px_#ffd700]"
          />
        ))}
      </div>

      {/* Top Header */}
      <div className="z-10 mt-1 text-center shrink-0">
        <span className="font-cinzel text-[10px] tracking-[0.3em] text-emerald-400 font-bold uppercase">
          OWL POST DELIVERY
        </span>
        <h2 className="font-cinzel text-base font-bold text-amber-200 mt-0.5">
          {isOpen ? 'A LETTER FOR SLYRA' : 'A LETTER HAS ARRIVED'}
        </h2>
      </div>

      {/* Center Interactive Envelope & Letter */}
      <div className="z-10 flex flex-col items-center justify-center my-2 w-full max-w-sm mx-auto flex-1 min-h-0">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Floating Envelope */
            <motion.div
              key="closed-envelope"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ duration: 0.8, type: 'spring' }}
              onClick={handleEnvelopeClick}
              className="relative cursor-pointer group flex flex-col items-center my-auto"
            >
              {/* Golden Halo Ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/20 rounded-3xl blur-xl animate-pulse" />

              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border border-amber-500/40 shadow-[0_0_35px_rgba(255,215,0,0.3)] group-active:scale-95 transition-transform duration-200">
                <img
                  src="/assets/objects/magic-envelope.jpg"
                  alt="Wax Sealed Hogwarts Letter for Slyra"
                  className="w-full h-full object-cover"
                />

                {/* Wax Seal Tap Hint Overlay */}
                <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-end pb-5">
                  <div className="glass-panel py-1.5 px-4 rounded-full border border-amber-400/40 flex items-center gap-2 animate-bounce">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span className="font-cinzel text-xs font-bold text-amber-200 tracking-wider">
                      TAP TO BREAK SEAL
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Open Parchment Letter - Structured Fixed Header with Contained Body Scroll */
            <motion.div
              key="open-parchment"
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="w-full h-full flex flex-col min-h-0 rounded-2xl glass-parchment border border-amber-400/50 shadow-[0_0_40px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              {/* Fixed Solid Header at Top of Card */}
              <div className="bg-[#241a10] border-b border-amber-500/40 px-4 py-2.5 flex justify-between items-baseline shrink-0">
                <p className="font-cinzel font-bold text-base text-amber-300 tracking-wide">
                  Dear Slyra,
                </p>
                <span className="font-cinzel text-[10px] text-emerald-300 font-semibold tracking-wider">
                  28 AUGUST 2026
                </span>
              </div>

              {/* Contained Scrollable Body Content */}
              <div className="p-4 overflow-y-auto flex-1 custom-scrollbar space-y-2.5 text-left">
                <p className="font-cormorant text-[15px] leading-relaxed text-amber-100/95">
                  I thought I would write you something this year instead of simply saying Happy Raksha Bandhan.
                </p>
                <p className="font-cormorant italic text-[14px] text-slate-300 leading-relaxed">
                  Because sometimes a simple message doesn't really say everything.
                </p>
                <p className="font-cinzel font-bold text-amber-200 text-sm tracking-wide pt-1">
                  I missed you.
                </p>
                <p className="font-cormorant text-[14.5px] leading-relaxed text-amber-100/90">
                  I missed having you around.<br />
                  I missed the random conversations.<br />
                  I missed the stupid little moments that somehow became memories.
                </p>
                <p className="font-cormorant font-semibold text-amber-200 text-[15px]">
                  And honestly, I missed you.
                </p>
                <p className="font-cormorant text-[14.5px] text-slate-200">
                  This year, the distance won.
                </p>
                <p className="font-cormorant text-[14.5px] leading-relaxed text-amber-100/90">
                  I couldn't travel to Ahm due to all the issues are going and sit there beside you while you tied the rakhi on this day.
                </p>
                <p className="font-cormorant font-semibold text-emerald-300 text-[15px]">
                  So I brought you here instead.
                </p>
                <p className="font-cormorant text-[14.5px] leading-relaxed text-amber-100/90">
                  I know this little bit of magic can't replace actually being there. But I wanted to give you something that feels a little more like us.
                </p>

                <div className="p-2.5 rounded-xl glass-panel border border-amber-400/40 my-2 text-center">
                  <p className="font-cormorant italic text-amber-200 font-bold text-[15px]">
                    “If I couldn't reach Slyra... perhaps magic could.”
                  </p>
                </div>

                <p className="font-cormorant text-[14.5px] leading-relaxed text-amber-100/90">
                  And maybe that's why I keep wishing for one simple thing — a day where we can actually meet again.
                </p>
                <p className="font-cormorant italic text-[14px] text-slate-200 leading-relaxed pl-2 border-l-2 border-amber-500/40">
                  No big plan.<br />
                  No special occasion.<br />
                  Just a few hours together, talking, laughing, going somewhere, doing something stupid like we always do.
                </p>
                <p className="font-cormorant text-[14.5px] leading-relaxed text-amber-100/90">
                  I really hope that day comes soon. Because there are still so many memories I want us to make.
                </p>

                <div className="p-2.5 rounded-xl glass-panel border border-emerald-500/40 my-2 text-center">
                  <p className="font-cormorant italic text-emerald-200 font-bold text-[15px]">
                    “Until that day, I'll keep this little thread between us.”
                  </p>
                </div>

                <p className="font-cinzel text-red-400 font-bold text-center text-sm pt-1">
                  Happy Raksha Bandhan, Didi ❤️
                </p>

                {/* Sign-off */}
                <div className="pt-2 border-t border-amber-500/25 text-right">
                  <span className="font-cinzel font-bold text-base text-amber-300">
                    — Jeet
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Action Button - Fixed outside parchment */}
      <div className="z-10 mb-4 max-w-xs mx-auto w-full shrink-0">
        {isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={handleProceed}
            className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>ENTER THE CASTLE →</span>
            <ChevronRight className="w-4 h-4 text-emerald-950" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

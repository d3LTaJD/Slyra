import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface InteractiveTyingHandsProps {
  progress: number; // 0 to 1
  isTied: boolean;
}

export const InteractiveTyingHands: React.FC<InteractiveTyingHandsProps> = ({
  progress,
  isTied,
}) => {
  return (
    <div className="relative w-full h-[260px] xs:h-[300px] md:h-[360px] max-h-[38vh] flex items-center justify-center select-none overflow-hidden rounded-2xl shadow-2xl border border-emerald-500/30 shrink-0">
      {/* Background Soft Magical Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none" />

      {/* Main Personal Hogwarts Rakhi Ceremony Photograph */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{
          scale: isTied ? 1.05 : 1 + progress * 0.06,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <img
          src="/assets/ceremony/personal-rakhi-tie.png"
          alt="Slyra and Jeet in Hogwarts Great Hall"
          className="w-full h-full object-cover filter contrast-[1.05] brightness-95"
        />
      </motion.div>

      {/* Bottom Subtle Status Badge */}
      <div className="absolute bottom-3 inset-x-0 z-20 flex justify-center pointer-events-none">
        <div className="glass-panel py-1 px-4 rounded-full border border-amber-400/40 flex items-center gap-1.5 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="font-cinzel text-[10px] font-bold text-amber-200 tracking-wider uppercase">
            {isTied
              ? '✦ UNBREAKABLE BOND SEALED ✦'
              : progress > 0
              ? `Tying Rakhi: ${Math.round(progress * 100)}%`
              : 'Hold below to tie Rakhi'}
          </span>
        </div>
      </div>
    </div>
  );
};

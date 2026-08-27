import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { experienceConfig } from '../data/experienceConfig';
import { soundEngine } from '../audio/SoundEngine';

interface GiftSceneProps {
  onOpenGift: () => void;
}

export const GiftScene: React.FC<GiftSceneProps> = ({ onOpenGift }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    soundEngine.playChime([659.25, 783.99, 1046.5, 1318.51, 1567.98]);

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate([40, 40, 100]);
      } catch {
        // ignore
      }
    }

    setTimeout(() => {
      onOpenGift();
    }, 1400);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 z-20 select-none overflow-hidden bg-gradient-to-b from-[#050711] via-[#07150e] to-black">
      {/* Radial Aura */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="z-10 mt-6 text-center">
        <span className="font-cinzel text-xs tracking-[0.25em] text-emerald-400 uppercase">
          An Enchanted Delivery
        </span>
        <h2 className="font-cinzel text-xl font-bold text-amber-200 mt-1 text-glow-gold">
          {experienceConfig.gift.intro}
        </h2>
      </div>

      {/* Center Gift Box Object */}
      <div className="z-10 my-auto flex flex-col items-center justify-center max-w-sm mx-auto w-full">
        <motion.div
          animate={{
            scale: isOpening ? [1, 1.15, 0.95] : 1,
            rotate: isOpening ? [0, -3, 3, 0] : 0,
          }}
          transition={{ duration: 0.8 }}
          onClick={handleOpen}
          className="relative cursor-pointer group flex flex-col items-center"
        >
          {/* Glowing Aura Ring */}
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/30 via-amber-500/30 to-emerald-500/30 rounded-3xl blur-2xl animate-pulse" />

          {/* Gift Box Image */}
          <div className="relative w-64 h-64 rounded-3xl overflow-hidden border border-amber-400/50 shadow-[0_0_40px_rgba(0,255,136,0.35)] group-hover:scale-105 group-active:scale-95 transition-all duration-300">
            <img
              src="/assets/objects/gift-box.jpg"
              alt="Enchanted Emerald Gift Parcel"
              className="w-full h-full object-cover"
            />
            
            {/* Ribbon glow highlight */}
            <div className="absolute inset-0 bg-black/15 flex items-end justify-center pb-4">
              <div className="glass-panel py-1.5 px-4 rounded-full border border-amber-400/50 flex items-center gap-2 animate-bounce">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-cinzel text-xs font-bold text-amber-200 tracking-wider">
                  TAP TO UNWRAP
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Subtext */}
        <p className="mt-6 font-cormorant italic text-base text-amber-100/90 text-center max-w-xs">
          "{experienceConfig.gift.subtext}"
        </p>
      </div>

      {/* Bottom Button */}
      <div className="z-10 mb-8 max-w-xs mx-auto w-full">
        <button
          onClick={handleOpen}
          className="w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-emerald-950" />
          <span>{isOpening ? 'UNWRAPPING MAGIC...' : experienceConfig.gift.button}</span>
        </button>
      </div>
    </div>
  );
};

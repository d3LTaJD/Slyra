import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, ChevronRight, Heart } from 'lucide-react';
import { experienceConfig } from '../data/experienceConfig';
import { soundEngine } from '../audio/SoundEngine';

interface ChocolateSceneProps {
  onNextGift: () => void;
}

export const ChocolateScene: React.FC<ChocolateSceneProps> = ({ onNextGift }) => {
  const [chocolates, setChocolates] = useState(experienceConfig.chocolates);
  const [selectedChocolateId, setSelectedChocolateId] = useState<number | null>(1);

  const handleSelect = (id: number) => {
    soundEngine.playChime([783.99, 987.77, 1318.51, 1567.98]);
    setSelectedChocolateId(id);
    setChocolates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unwrapped: true } : c))
    );
  };

  const allUnwrapped = chocolates.every((c) => c.unwrapped);
  const activeItem = chocolates.find((c) => c.id === selectedChocolateId) || chocolates[0];

  const handleProceed = () => {
    soundEngine.playChime([880, 1174.66, 1760]);
    onNextGift();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 pb-6 z-20 select-none overflow-hidden text-amber-100">
      {/* Background Magical Confectionery Chamber with Warm Candlelit Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/environments/great-hall.png"
          alt="Magical Confectionery Chamber"
          className="w-full h-full object-cover object-top filter brightness-[0.5] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-radial from-amber-500/15 via-transparent to-black/90" />
      </div>

      {/* Floating Confectionery Stardust & Sugar Embers */}
      <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '105%', x: `${10 + (i * 18) % 85}%`, opacity: 0 }}
            animate={{ y: '-5%', opacity: [0, 0.8, 0], scale: [0.6, 1.2, 0.8] }}
            transition={{ duration: 6 + (i % 4), repeat: Infinity, delay: i * 0.6 }}
            className="absolute w-2 h-2 rounded-full bg-amber-300 blur-[1px] shadow-[0_0_10px_#ffd700]"
          />
        ))}
      </div>

      {/* Top Header */}
      <div className="z-10 mt-1 text-center shrink-0">
        <span className="font-cinzel text-[10px] tracking-[0.25em] text-emerald-400 font-bold uppercase drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]">
          FORTESCUE'S MAGICAL CONFECTIONS
        </span>
        <h2 className="font-cinzel text-lg font-black text-amber-200 mt-0.5 text-glow-gold">
          A LITTLE SWEETNESS, FOR SLYRA
        </h2>
        <p className="font-cormorant italic text-xs text-slate-200 mt-0.5 max-w-xs mx-auto drop-shadow">
          “Some memories are sweeter when you know who you shared them with.”
        </p>
      </div>

      {/* Center Chocolates Box & Selection */}
      <div className="z-10 my-auto flex flex-col items-center max-w-sm mx-auto w-full space-y-2.5 flex-1 min-h-0 justify-center">
        {/* Hero Confectionery Box */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full h-28 xs:h-32 rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-[0_0_35px_rgba(255,215,0,0.35)] shrink-0 group"
        >
          <img
            src="/assets/objects/chocolate-box.jpg"
            alt="Fortescue's Magical Confections"
            className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end justify-between p-2.5">
            <span className="font-cinzel text-[10px] text-amber-300 font-bold tracking-wider uppercase text-glow-gold">
              ✦ THREE MEMORIES OF JEET & SLYRA
            </span>
            <span className="font-cinzel text-[9px] text-emerald-300/90 font-semibold uppercase bg-black/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
              {chocolates.filter((c) => c.unwrapped).length}/3 UNWRAPPED
            </span>
          </div>
        </motion.div>

        {/* 3 Confection Selection Gems - Clear & Beautiful without Text Cutoff */}
        <div className="grid grid-cols-3 gap-2 w-full shrink-0">
          {chocolates.map((item, idx) => {
            const isSelected = selectedChocolateId === item.id;
            const titles = ['THE LAUGHS', 'THE DISTANCE', 'NEXT CHAPTER'];
            const tags = ['M–I', 'M–II', 'M–III'];
            const icons = ['✨', '🌌', '🚀'];

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center transition-all border text-center cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'glass-panel-gold border-amber-400 text-amber-200 scale-105 shadow-[0_0_20px_rgba(255,215,0,0.5)]'
                    : item.unwrapped
                    ? 'glass-panel border-emerald-500/50 text-emerald-300'
                    : 'bg-black/70 border-slate-700/80 text-slate-400 hover:border-amber-500/40'
                }`}
              >
                {/* Pill Tag */}
                <span className="font-cinzel text-[8.5px] tracking-wider text-amber-400/90 font-bold mb-0.5">
                  {tags[idx]}
                </span>

                <div className="relative mb-0.5">
                  <span className="text-base">{icons[idx]}</span>
                  {item.unwrapped && (
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-0.5 shadow-sm">
                      <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                    </span>
                  )}
                </div>

                <span className="font-cinzel text-[9px] font-bold tracking-wider uppercase line-clamp-1">
                  {titles[idx]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Unwrapped Memory Card */}
        <AnimatePresence mode="wait">
          {!allUnwrapped && activeItem && (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full glass-parchment p-3 rounded-2xl border border-amber-400/50 shadow-2xl text-center space-y-1 shrink-0"
            >
              <div className="flex items-center justify-center gap-1.5 text-amber-300 font-cinzel text-xs font-bold tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{activeItem.name}</span>
              </div>
              <p className="font-cormorant italic text-[14.5px] text-amber-100 leading-relaxed font-medium">
                "{activeItem.message}"
              </p>
            </motion.div>
          )}

          {allUnwrapped && (
            <motion.div
              key="all-unwrapped"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full glass-panel-gold p-3 rounded-2xl border border-amber-400/60 shadow-[0_0_35px_rgba(255,215,0,0.35)] text-center space-y-1 shrink-0"
            >
              <div className="inline-flex p-1 rounded-full bg-emerald-950/80 border border-emerald-400">
                <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 animate-pulse" />
              </div>
              <h3 className="font-cinzel text-sm font-black text-amber-200 text-glow-gold">
                ALL MEMORIES UNWRAPPED ✨
              </h3>
              <p className="font-cormorant italic text-[13.5px] text-emerald-200 leading-relaxed font-medium">
                "For all the memories we've lived, and all the unwritten ones waiting ahead."
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Button */}
      <div className="z-10 mb-4 max-w-xs mx-auto w-full shrink-0">
        {allUnwrapped ? (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleProceed}
            className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>OUR STORY CONTINUES →</span>
            <ChevronRight className="w-4 h-4 text-emerald-950" />
          </motion.button>
        ) : (
          <div className="text-center">
            <p className="font-cinzel text-[11px] tracking-widest text-emerald-300/90 font-bold uppercase drop-shadow">
              Tap each confection to unwrap ({chocolates.filter((c) => c.unwrapped).length}/3)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

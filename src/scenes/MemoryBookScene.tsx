import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, BookOpen } from 'lucide-react';
import { experienceConfig } from '../data/experienceConfig';
import { soundEngine } from '../audio/SoundEngine';

interface MemoryBookSceneProps {
  onFinishBook: () => void;
}

export const MemoryBookScene: React.FC<MemoryBookSceneProps> = ({ onFinishBook }) => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const pages = experienceConfig.memoryPages;
  const currentPage = pages[currentPageIndex];

  const handleNextPage = () => {
    if (currentPageIndex < pages.length - 1) {
      soundEngine.playPageFlip();
      setCurrentPageIndex((prev) => prev + 1);
    } else {
      soundEngine.playChime([880, 1174.66, 1760]);
      onFinishBook();
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      soundEngine.playPageFlip();
      setCurrentPageIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 z-20 select-none overflow-hidden bg-gradient-to-b from-[#050711] via-[#07150e] to-black">
      {/* Top Header */}
      <div className="z-10 mt-3 text-center">
        <span className="font-cinzel text-xs tracking-[0.25em] text-emerald-400 font-bold uppercase">
          THE BOOK OF OUR STORY
        </span>
        <h2 className="font-cinzel text-lg font-bold text-amber-200 mt-0.5 text-glow-gold flex items-center justify-center gap-1.5">
          <BookOpen className="w-4 h-4 text-amber-300" />
          <span>OUR LITTLE BOOK</span>
        </h2>
      </div>

      {/* Center Interactive Book Page */}
      <div className="z-10 my-auto w-full max-w-sm mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage.id}
            initial={{ opacity: 0, x: 25, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -25, rotateY: 8 }}
            transition={{ duration: 0.4 }}
            className="relative glass-parchment p-5 rounded-2xl border border-amber-400/50 shadow-[0_0_40px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[390px] max-h-[58vh] overflow-y-auto"
          >
            {/* Vintage Corner Runes */}
            <div className="absolute top-2 left-2 text-amber-400/40 text-xs">❖</div>
            <div className="absolute top-2 right-2 text-amber-400/40 text-xs">❖</div>
            <div className="absolute bottom-2 left-2 text-amber-400/40 text-xs">❖</div>
            <div className="absolute bottom-2 right-2 text-amber-400/40 text-xs">❖</div>

            <div>
              {/* Page Title */}
              <div className="border-b border-amber-500/20 pb-2 mb-3">
                <h3 className="font-cinzel font-bold text-xs text-amber-300 tracking-wide uppercase">
                  {currentPage.title}
                </h3>
              </div>

              {/* Photo for Chapter 1 */}
              {currentPage.image && (
                <div className="relative w-full h-32 rounded-xl overflow-hidden mb-3 border border-amber-500/30 shadow-md">
                  <img
                    src={currentPage.image}
                    alt={currentPage.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1.5 right-1.5 flex gap-1 bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span className="text-[9px] font-cinzel text-amber-200 font-bold">Jeet & Slyra</span>
                  </div>
                </div>
              )}

              {/* Page Text Content */}
              <div className="space-y-2 font-cormorant text-[15px] leading-relaxed text-amber-100/90 whitespace-pre-line text-left">
                {currentPage.content}
              </div>
            </div>

            {/* Bottom Quote & Page Indicator */}
            <div className="pt-2.5 border-t border-amber-500/20 mt-3 flex items-center justify-between gap-2">
              {currentPage.quote ? (
                <p className="font-cormorant text-xs text-amber-200 font-semibold italic">
                  — {currentPage.quote}
                </p>
              ) : <div />}
              <span className="font-cinzel text-[10px] text-emerald-300/80 font-bold shrink-0">
                {currentPageIndex + 1} / {pages.length}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Page Nav Arrows */}
        <div className="flex items-center justify-between mt-3 px-2">
          <button
            onClick={handlePrevPage}
            disabled={currentPageIndex === 0}
            className="p-2 rounded-full glass-panel border border-slate-700 text-slate-300 disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex gap-1.5">
            {pages.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentPageIndex ? 'w-6 bg-amber-400' : 'w-1.5 bg-emerald-950 border border-emerald-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNextPage}
            className="p-2 rounded-full glass-panel border border-amber-500/40 text-amber-200 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="z-10 mb-5 max-w-xs mx-auto w-full">
        <button
          onClick={handleNextPage}
          className="w-full py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm tracking-widest text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-[0_0_25px_rgba(255,215,0,0.5)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {currentPageIndex === pages.length - 1 ? (
            <>
              <span>LOOK UP AT THE SKY →</span>
              <ChevronRight className="w-4 h-4 text-emerald-950" />
            </>
          ) : (
            <>
              <span>NEXT CHAPTER →</span>
              <ChevronRight className="w-4 h-4 text-emerald-950" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

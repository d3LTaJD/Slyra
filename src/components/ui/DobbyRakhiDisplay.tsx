import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface DobbyRakhiDisplayProps {
  onClick: () => void;
}

export const DobbyRakhiDisplay: React.FC<DobbyRakhiDisplayProps> = ({ onClick }) => {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/characters/dobby-rakhi.png';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Clean white removal with smooth antialiased edges
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const minVal = Math.min(r, g, b);
        if (minVal > 220) {
          if (minVal > 245) {
            data[i + 3] = 0;
          } else {
            const factor = (245 - minVal) / 25;
            data[i + 3] = Math.round(data[i + 3] * factor);
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setTransparentSrc(canvas.toDataURL('image/png'));
    };
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, type: 'spring' }}
      onClick={onClick}
      className="relative cursor-pointer group flex flex-col items-center select-none w-full my-auto"
    >
      {/* Radiant Golden Altar Halo & Floor Reflection Glow */}
      <div className="absolute inset-0 bg-radial from-amber-400/35 via-emerald-500/20 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none scale-125" />

      {/* Dobby Large Character Cutout with Gentle Floating Hover */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-72 h-80 max-h-[44vh] flex items-center justify-center filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)] drop-shadow-[0_0_25px_rgba(255,215,0,0.5)] group-hover:scale-105 active:scale-95 transition-transform duration-300"
      >
        {transparentSrc ? (
          <img
            src={transparentSrc}
            alt="Dobby holding the sacred Rakhi thread"
            className="w-full h-full object-contain"
          />
        ) : (
          <img
            src="/assets/characters/dobby-rakhi.png"
            alt="Dobby holding the sacred Rakhi thread"
            className="w-full h-full object-contain"
          />
        )}

        {/* Floating Golden Sparks around Dobby's Hand & Rakhi */}
        <Sparkles className="absolute top-1/2 left-8 w-6 h-6 text-amber-300 animate-spin" />
        <Sparkles className="absolute bottom-12 left-12 w-5 h-5 text-emerald-400 animate-pulse" />
        <Sparkles className="absolute top-1/4 right-10 w-4 h-4 text-amber-200 animate-bounce" />
      </motion.div>

      {/* Glowing Floating Tag */}
      <div className="-mt-3 bg-black/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-400/80 shadow-[0_0_20px_rgba(255,215,0,0.5)] flex items-center gap-2 z-10">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
        <span className="font-cinzel text-xs font-bold text-amber-200 tracking-wider uppercase text-glow-gold">
          DOBBY'S DELIVERY ✨
        </span>
      </div>
    </motion.div>
  );
};

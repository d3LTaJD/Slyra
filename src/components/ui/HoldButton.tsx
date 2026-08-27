import React, { useState, useRef, useEffect } from 'react';
import { soundEngine } from '../../audio/SoundEngine';
import { Sparkles } from 'lucide-react';

interface HoldButtonProps {
  onComplete: () => void;
  onProgressUpdate?: (progress: number) => void;
  label?: string;
  duration?: number; // ms to complete (defaults to 10000ms for the 10s song)
}

export const HoldButton: React.FC<HoldButtonProps> = ({
  onComplete,
  onProgressUpdate,
  label = 'HOLD TO TIE',
  duration = 10000,
}) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const accumulatedMsRef = useRef<number>(0);
  const startMsRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const startHold = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    if (completedRef.current) return;
    setIsHolding(true);
    startMsRef.current = Date.now();
    soundEngine.init();
    
    // Play / Resume the song
    soundEngine.playTrack('/assets/audio/i_hate_you_gnash.mp3', false, 0.95);

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(30);
      } catch {
        // ignore
      }
    }

    const tick = () => {
      if (!startMsRef.current) return;
      const currentSessionMs = Date.now() - startMsRef.current;
      const totalElapsedMs = accumulatedMsRef.current + currentSessionMs;
      const currentPct = Math.min(100, (totalElapsedMs / duration) * 100);

      setProgress(currentPct);
      onProgressUpdate?.(currentPct / 100);

      // Micro-haptic feedback
      if ('vibrate' in navigator && Math.random() < 0.15) {
        try {
          navigator.vibrate(15);
        } catch {
          // ignore
        }
      }

      if (currentPct >= 100) {
        completedRef.current = true;
        setIsHolding(false);
        soundEngine.playRakhiBurst();
        if ('vibrate' in navigator) {
          try {
            navigator.vibrate([60, 40, 100]);
          } catch {
            // ignore
          }
        }
        onComplete();
      } else {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  };

  const endHold = () => {
    if (completedRef.current) return;
    if (startMsRef.current) {
      accumulatedMsRef.current += Date.now() - startMsRef.current;
      startMsRef.current = null;
    }
    setIsHolding(false);
    
    // Pause the song when released
    soundEngine.pauseTrack();

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      soundEngine.stopTrack();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center select-none touch-none w-full max-w-xs mx-auto">
      {/* Outer Golden Aura Ring */}
      <div
        className={`absolute rounded-full transition-all duration-300 pointer-events-none ${
          isHolding
            ? 'w-28 h-28 bg-emerald-500/25 blur-xl scale-110'
            : 'w-28 h-28 bg-amber-500/15 blur-lg scale-100'
        }`}
      />

      <div
        onTouchStart={startHold}
        onTouchEnd={endHold}
        onTouchCancel={endHold}
        onMouseDown={startHold}
        onMouseUp={endHold}
        onMouseLeave={endHold}
        className={`relative flex items-center justify-center rounded-full cursor-pointer transition-all duration-300 ${
          isHolding ? 'w-24 h-24 scale-95' : 'w-28 h-28 hover:scale-105 active:scale-95'
        }`}
      >
        {/* SVG Progress Circle */}
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 120 120">
          {/* Background Track */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="stroke-emerald-950/80"
            strokeWidth="5"
            fill="none"
          />
          {/* Progress Stroke */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="stroke-amber-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.9)]"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
            style={{ transition: isHolding ? 'none' : 'stroke-dashoffset 0.2s ease-out' }}
          />
        </svg>

        {/* Clean Inner Glowing Disc */}
        <div
          className={`absolute rounded-full flex flex-col items-center justify-center border transition-all duration-300 ${
            isHolding
              ? 'w-20 h-20 bg-gradient-to-br from-emerald-900 via-emerald-950 to-black border-emerald-400 shadow-[0_0_30px_rgba(0,255,136,0.8)]'
              : 'w-22 h-22 bg-gradient-to-br from-[#22180d] via-[#140e08] to-black border-amber-500/70 shadow-[0_0_20px_rgba(255,215,0,0.4)]'
          }`}
        >
          <Sparkles
            className={`transition-all ${
              isHolding ? 'w-5 h-5 mb-0.5 text-emerald-300 animate-spin' : 'w-5 h-5 mb-1 text-amber-300 animate-pulse'
            }`}
          />
          <span className="font-cinzel text-xs tracking-wider text-amber-200 text-center font-bold px-1 text-glow-gold">
            {isHolding ? `${Math.round(progress)}%` : progress > 0 ? `${Math.round(progress)}%` : label}
          </span>
        </div>
      </div>

      <p className="mt-2 text-[11px] tracking-widest text-emerald-300/90 font-cinzel uppercase text-center font-medium">
        {isHolding
          ? 'Playing song & tying...'
          : progress > 0
          ? 'Hold again to resume song'
          : 'Press & hold to play & tie'}
      </p>
    </div>
  );
};

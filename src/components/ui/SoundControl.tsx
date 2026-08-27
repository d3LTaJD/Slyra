import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../../audio/SoundEngine';

export const SoundControl = () => {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(soundEngine.getMuted());
  }, []);

  const toggleSound = () => {
    soundEngine.init();
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundEngine.playChime([880, 1174.66]);
    }
  };

  return (
    <button
      onClick={toggleSound}
      aria-label={isMuted ? 'Unmute magical ambience' : 'Mute magical ambience'}
      className="fixed top-4 right-4 z-50 p-2.5 rounded-full glass-panel border border-emerald-500/30 text-emerald-400 active:scale-95 transition-all shadow-lg hover:border-emerald-400 hover:text-emerald-300"
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-gray-400" />
      ) : (
        <div className="relative">
          <Volume2 className="w-5 h-5 text-emerald-400" />
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>
      )}
    </button>
  );
};

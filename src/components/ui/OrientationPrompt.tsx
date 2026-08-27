import { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';

export const OrientationPrompt = () => {
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      // If mobile width > height and height < 600
      const landscape = window.innerWidth > window.innerHeight && window.innerHeight < 600;
      setIsLandscape(landscape);
    };

    window.addEventListener('resize', checkOrientation);
    checkOrientation();

    return () => window.removeEventListener('resize', checkOrientation);
  }, []);

  if (!isLandscape) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-amber-100 pointer-events-auto">
      <Smartphone className="w-14 h-14 text-emerald-400 animate-bounce mb-4 rotate-90" />
      <h3 className="font-cinzel text-xl font-bold text-amber-300 mb-2">Turn Phone Upright</h3>
      <p className="text-sm font-outfit text-slate-300 max-w-xs">
        For the most magical Raksha Bandhan experience, please rotate your device to portrait mode.
      </p>
    </div>
  );
};

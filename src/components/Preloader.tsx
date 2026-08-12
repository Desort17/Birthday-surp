import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Volume2 } from 'lucide-react';

interface PreloaderProps {
  onEnter: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsReady(true);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(() => {
      onEnter();
    }, 800);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0714] text-white overflow-hidden"
        >
          {/* Glowing background gradient circles */}
          <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-rose-600/20 to-pink-600/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />

          {/* Heart Flower Container */}
          <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="relative mb-8"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 p-1 shadow-[0_0_40px_rgba(244,63,94,0.6)] flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#130b1c] flex items-center justify-center">
                  <Heart className="w-12 h-12 text-rose-400 fill-rose-500/30 animate-pulse" />
                </div>
              </div>
              <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            </motion.div>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.3em] text-rose-300 font-medium mb-2"
            >
              A Romantic Birthday Experience
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-pink-200 mb-6"
            >
              For Antje ✨
            </motion.h1>

            {/* Progress Bar or Start Button */}
            {!isReady ? (
              <div className="w-full max-w-xs">
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden p-0.5 mb-3 border border-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-rose-500 via-pink-400 to-amber-300 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.8)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-rose-200/70 font-mono tracking-wider">
                  Gathering starlight & flowers... {progress}%
                </p>
              </div>
            ) : (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-medium text-lg shadow-[0_0_30px_rgba(244,63,94,0.6)] hover:shadow-[0_0_50px_rgba(244,63,94,0.9)] transition-all duration-300 flex items-center gap-3 border border-rose-300/40"
              >
                <Sparkles className="w-5 h-5 text-amber-200" />
                <span>Unveil Antje's Surprise</span>
                <Volume2 className="w-4 h-4 text-rose-200 ml-1 opacity-80 group-hover:animate-bounce" />
              </motion.button>
            )}

            <p className="text-[11px] text-white/40 mt-6 flex items-center justify-center gap-1">
              <span>👈 Hand gesture enabled • Click anywhere to interact</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

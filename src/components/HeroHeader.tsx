import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Gift, Mail, Cake, Camera, Compass } from 'lucide-react';

interface HeroHeaderProps {
  onOpenLetter: () => void;
  onScrollToSection: (id: string) => void;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ onOpenLetter, onScrollToSection }) => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-16 text-center text-white overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating flower petals simulation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: -50,
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
              rotate: 0,
              opacity: 0.8,
            }}
            animate={{
              y: 900,
              x: `+=${(Math.random() - 0.5) * 150}`,
              rotate: 360,
            }}
            transition={{
              repeat: Infinity,
              duration: 10 + i * 2,
              delay: i * 1.5,
              ease: 'linear',
            }}
            className="absolute text-rose-300/40"
          >
            🌸
          </motion.div>
        ))}
      </div>

      {/* Hero Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest shadow-[0_0_20px_rgba(244,63,94,0.3)] mb-6 backdrop-blur-md"
      >
        <Sparkles size={14} className="text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Celebrated with Endless Love • 2026</span>
        <Heart size={12} className="text-rose-400 fill-rose-400" />
      </motion.div>

      {/* Main Fluid Typography Headline */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-5xl sm:text-7xl md:text-8xl font-serif font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-amber-100 leading-[1.1] max-w-5xl mb-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
      >
        Happy Birthday, <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 italic">
          Antje! 💖
        </span>
      </motion.h1>

      {/* Romantic Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-base sm:text-xl text-rose-100/90 max-w-2xl font-light leading-relaxed mb-10 drop-shadow"
      >
        Welcome to your personalized digital sanctuary crafted with love, starlight, 3D WebGL magic, and sweet memories. You deserve all the joy in the universe!
      </motion.p>

      {/* Quick Action Navigation Shortcuts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-4 max-w-3xl"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenLetter}
          className="px-6 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-medium text-sm sm:text-base shadow-[0_0_30px_rgba(244,63,94,0.6)] hover:shadow-[0_0_50px_rgba(244,63,94,0.9)] border border-rose-300/40 flex items-center gap-2 transition-all"
        >
          <Mail size={18} className="text-rose-200" />
          <span>Read Secret Love Letter</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onScrollToSection('candles-section')}
          className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-sm sm:text-base border border-white/20 backdrop-blur-md flex items-center gap-2 transition-all"
        >
          <Cake size={18} className="text-rose-300" />
          <span>Blow Candle Flames</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onScrollToSection('presents-section')}
          className="px-6 py-3.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-medium text-sm sm:text-base border border-amber-400/30 backdrop-blur-md flex items-center gap-2 transition-all"
        >
          <Gift size={18} className="text-amber-300" />
          <span>Unwrap Birthday Presents</span>
        </motion.button>
      </motion.div>

      {/* Interactive Hand Gesture Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-16 text-rose-300/70 text-xs flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full border border-rose-500/20 backdrop-blur-sm"
      >
        <span>👇 Scroll down or click hand icons to explore Antje's world</span>
      </motion.div>
    </section>
  );
};

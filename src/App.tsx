import React, { useState } from 'react';
import { ThreeBackground } from './components/ThreeBackground';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { VinylPlayer } from './components/VinylPlayer';
import { HeroHeader } from './components/HeroHeader';
import { BentoGrid } from './components/BentoGrid';
import { PhotoGallery } from './components/PhotoGallery';
import { CosmicOrbit } from './components/CosmicOrbit';
import { BirthdayCakeCandles } from './components/BirthdayCakeCandles';
import { MemoriesTimeline } from './components/MemoriesTimeline';
import { GiftUnboxing } from './components/GiftUnboxing';
import { LoveLetterModal } from './components/LoveLetterModal';
import { WishJarModal } from './components/WishJarModal';
import { Heart, Sparkles, Mail, Volume2 } from 'lucide-react';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0714] text-white selection:bg-rose-500 selection:text-white font-sans relative overflow-x-hidden">
      {/* Custom Interactive Trail Cursor */}
      <CustomCursor />

      {/* 3D WebGL Canvas Background */}
      <ThreeBackground />

      {/* Preloader Intro */}
      {!hasEntered && (
        <Preloader onEnter={() => setHasEntered(true)} />
      )}

      {hasEntered && (
        <>
          {/* Top Floating Glass Navigation Header */}
          <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-5xl rounded-full bg-[#180e24]/80 backdrop-blur-xl border border-rose-500/30 px-4 py-2.5 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-md">
                <Heart size={16} className="fill-white" />
              </div>
              <span className="text-sm font-serif font-bold text-rose-100 hidden sm:inline">
                Antje's Birthday Celebration
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 text-xs">
              <button
                onClick={() => scrollToSection('presents-section')}
                className="hover:text-rose-300 transition-colors px-2.5 py-1 rounded-full hover:bg-white/5"
              >
                🎁 Presents
              </button>
              <button
                onClick={() => scrollToSection('candles-section')}
                className="hover:text-rose-300 transition-colors px-2.5 py-1 rounded-full hover:bg-white/5"
              >
                🎂 Candles
              </button>
              <button
                onClick={() => setIsLetterOpen(true)}
                className="px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-md flex items-center gap-1 hover:scale-105 transition-transform"
              >
                <Mail size={12} />
                <span>Love Letter</span>
              </button>
            </div>
          </header>

          {/* Main Content Sections */}
          <main className="relative z-10 space-y-12">
            <HeroHeader
              onOpenLetter={() => setIsLetterOpen(true)}
              onScrollToSection={scrollToSection}
            />

            <BentoGrid />

            <PhotoGallery />

            <CosmicOrbit />

            <BirthdayCakeCandles />

            <GiftUnboxing />

            <MemoriesTimeline />

            {/* Secret Love Letter Modal */}
            <LoveLetterModal
              isOpen={isLetterOpen}
              onClose={() => setIsLetterOpen(false)}
            />

            {/* Floating Wish Jar Drawer */}
            <WishJarModal />

            {/* Floating Vinyl Music Player */}
            <VinylPlayer />
          </main>

          {/* Footer */}
          <footer className="relative z-10 py-12 px-6 text-center border-t border-rose-500/20 bg-black/40 backdrop-blur-md mt-20">
            <div className="max-w-md mx-auto space-y-3">
              <div className="flex items-center justify-center gap-2 text-rose-400 font-serif">
                <Sparkles size={16} />
                <span className="text-base font-bold">Forever & Always, Antje</span>
                <Sparkles size={16} />
              </div>
              <p className="text-xs text-rose-200/60 leading-relaxed">
                Designed & built with 3D shaders, starlight, and infinite devotion for Antje's special birthday.
              </p>
              <p className="text-[10px] text-rose-400/40 font-mono">
                © 2026 • Happy Birthday Antje! 💖
              </p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

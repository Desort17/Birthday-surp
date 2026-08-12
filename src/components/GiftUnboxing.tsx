import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, X, Check, Heart, Hand, Award } from 'lucide-react';
import { GIFTS_LIST } from '../data/romanticContent';
import { GiftItem } from '../types';

export const GiftUnboxing: React.FC = () => {
  const [openedGifts, setOpenedGifts] = useState<Record<string, boolean>>({});
  const [activeGift, setActiveGift] = useState<GiftItem | null>(null);

  const handleOpenGift = (gift: GiftItem) => {
    // Trigger confetti burst
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: [gift.ribbonColor, '#ffffff', '#fbbf24'],
    });

    setOpenedGifts((prev) => ({ ...prev, [gift.id]: true }));
    setActiveGift(gift);
  };

  return (
    <section id="presents-section" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto text-white relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Gift size={14} /> Interactive Unboxing Experience
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-white">
          Birthday Presents for Antje 🎁
        </h2>
        <p className="text-sm sm:text-base text-rose-200/70 mt-3">
          Tap each luxury ribbon box to unwrap your custom romantic vouchers, playlists, and lifetime surprise promises.
        </p>
      </div>

      {/* Gift Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {GIFTS_LIST.map((gift, idx) => {
          const isOpened = !!openedGifts[gift.id];

          return (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => handleOpenGift(gift)}
              className="cursor-pointer relative group rounded-3xl p-6 bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/15 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between items-center text-center"
            >
              {/* Hand Gesture Hint */}
              <div className="absolute top-3 right-3 text-rose-300/80 text-[10px] font-mono flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                <Hand size={12} className="animate-bounce" /> {isOpened ? 'Opened' : 'Tap to unwrap'}
              </div>

              {/* Gift Box Icon with Ribbon */}
              <div className="my-8 relative">
                <motion.div
                  animate={isOpened ? { rotate: [0, 10, -10, 0], scale: 1.1 } : { scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${gift.boxGradient} p-1 border border-white/20 shadow-[0_0_30px_rgba(244,63,94,0.3)] flex items-center justify-center relative`}
                >
                  <Gift size={44} style={{ color: gift.ribbonColor }} />
                  {isOpened && (
                    <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full p-1 shadow-md">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                </motion.div>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-rose-100">{gift.title}</h3>
                <p className="text-xs text-rose-300/80 mt-1">{gift.subtitle}</p>
              </div>

              <button
                className={`mt-6 w-full py-2.5 px-4 rounded-full text-xs font-semibold transition-all ${
                  isOpened
                    ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
                    : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md hover:scale-105'
                }`}
              >
                {isOpened ? 'View Revealed Voucher' : 'Unwrap Ribbon ✨'}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Gift Detail Modal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
            onClick={() => setActiveGift(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#1c0f2a] border border-rose-500/40 rounded-3xl p-6 sm:p-8 text-white shadow-[0_0_80px_rgba(244,63,94,0.6)] text-center"
            >
              <button
                onClick={() => setActiveGift(null)}
                className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-400/40 mx-auto flex items-center justify-center mb-4">
                <Award size={32} className="text-amber-300 animate-pulse" />
              </div>

              <span className="text-xs font-semibold tracking-widest text-rose-300 uppercase">
                Official Birthday Certificate for Antje
              </span>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 to-amber-200 mt-2">
                {activeGift.surpriseTitle}
              </h3>

              <div className="my-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-rose-100/90 leading-relaxed font-light">
                {activeGift.surpriseContent}
              </div>

              {activeGift.code && (
                <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-dashed border-rose-400/50 flex flex-col items-center">
                  <span className="text-[10px] text-rose-300/70 uppercase tracking-widest">Redemption Pass Code</span>
                  <span className="text-base font-mono font-bold text-amber-200 tracking-wider mt-0.5">{activeGift.code}</span>
                </div>
              )}

              <button
                onClick={() => setActiveGift(null)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-medium text-sm shadow-md hover:scale-[1.02] transition-transform"
              >
                Accept Gift with Love ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

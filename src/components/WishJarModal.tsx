import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Send, Heart, Check, X } from 'lucide-react';

export const WishJarModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [wishText, setWishText] = useState('');
  const [savedWishes, setSavedWishes] = useState<string[]>([
    'Endless laughter, good health, and peace of mind.',
    'A year filled with cozy coffee mornings and spontaneous trips.',
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#fbbf24', '#f43f5e', '#ffffff'],
    });

    setSavedWishes([wishText, ...savedWishes]);
    setWishText('');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <>
      {/* Floating Wish Jar Launcher Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="px-4 py-3 rounded-2xl bg-[#1d112b]/90 border border-amber-400/40 text-amber-200 text-xs font-semibold shadow-[0_0_20px_rgba(251,191,36,0.4)] backdrop-blur-md flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Antje's Starlit Wish Jar</span>
        </motion.button>
      </div>

      {/* Wish Jar Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
            onClick={() => setIsOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#190d26] border border-amber-400/40 rounded-3xl p-6 sm:p-8 text-white shadow-[0_0_80px_rgba(251,191,36,0.4)]"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/40 mx-auto flex items-center justify-center mb-3">
                  <Sparkles size={32} className="text-amber-300 animate-bounce" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-amber-200">
                  Antje's Starlit Wish Jar 🌟
                </h3>
                <p className="text-xs text-rose-200/70 mt-1">
                  Type a birthday wish to seal it into this glowing jar of fireflies and stars.
                </p>
              </div>

              {/* Wish Input Form */}
              <form onSubmit={handleSubmitWish} className="space-y-4 mb-6">
                <div>
                  <textarea
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                    placeholder="Write your secret birthday wish here..."
                    rows={3}
                    className="w-full rounded-2xl bg-white/5 border border-white/15 p-4 text-sm text-rose-100 placeholder-rose-300/40 focus:outline-none focus:border-amber-400/80 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-medium text-xs shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  <span>Seal Wish Into Starlight</span>
                </button>
              </form>

              {isSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs text-center mb-4 flex items-center justify-center gap-2">
                  <Check size={14} /> Wish successfully captured in starlight!
                </div>
              )}

              {/* Jar Wishes List */}
              <div className="border-t border-white/10 pt-4">
                <span className="text-[10px] text-amber-300 font-mono uppercase tracking-widest block mb-2">
                  Wishes Sealed in the Jar ({savedWishes.length})
                </span>
                <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                  {savedWishes.map((w, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-rose-100/80 flex items-start gap-2">
                      <Heart size={12} className="text-rose-400 flex-shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

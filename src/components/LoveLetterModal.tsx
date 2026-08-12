import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Mail, Heart, Sparkles, X, Copy, Check, Feather } from 'lucide-react';
import { LOVE_LETTER_ANTJE } from '../data/romanticContent';

interface LoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoveLetterModal: React.FC<LoveLetterModalProps> = ({ isOpen, onClose }) => {
  const [isUnsealed, setIsUnsealed] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleUnseal = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#ec4899', '#ffffff'],
    });
    setIsUnsealed(true);
  };

  const handleCopyLetter = () => {
    const text = `${LOVE_LETTER_ANTJE.salutation}\n\n${LOVE_LETTER_ANTJE.bodyParagraphs.join('\n\n')}\n\n${LOVE_LETTER_ANTJE.closing}\n${LOVE_LETTER_ANTJE.signature}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-[#1c0e29] border border-rose-500/40 rounded-3xl p-6 sm:p-10 text-white shadow-[0_0_90px_rgba(244,63,94,0.6)] overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/10 rounded-full transition-colors z-20"
          >
            <X size={20} />
          </button>

          {!isUnsealed ? (
            /* Envelope Sealed View */
            <div className="flex flex-col items-center text-center py-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUnseal}
                className="relative cursor-pointer w-64 h-44 rounded-2xl bg-gradient-to-br from-rose-900 via-rose-800 to-pink-950 border-2 border-rose-400/50 shadow-2xl flex flex-col items-center justify-center p-4 group"
              >
                {/* Wax Seal */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 border-2 border-amber-300 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.8)] group-hover:scale-110 transition-transform">
                  <Heart size={28} className="text-white fill-white animate-pulse" />
                </div>
                <p className="text-xs font-serif italic text-rose-200 mt-3">Antje's Confidential Letter</p>
                <span className="text-[10px] text-amber-300 uppercase tracking-widest mt-1">Tap Wax Seal to Open</span>
              </motion.div>

              <p className="text-xs text-rose-300/70 mt-6 flex items-center gap-1">
                <Feather size={14} /> Sealed with everlasting love & warmth
              </p>
            </div>
          ) : (
            /* Opened Letter Letterhead */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-rose-500/30 pb-4">
                <div className="flex items-center gap-2 text-rose-400 font-serif">
                  <Feather size={20} />
                  <span className="text-lg font-bold">Secret Letter for Antje</span>
                </div>
                <span className="text-xs font-mono text-rose-300/70">{LOVE_LETTER_ANTJE.date}</span>
              </div>

              <p className="text-xl font-serif font-bold text-amber-200">{LOVE_LETTER_ANTJE.salutation}</p>

              <div className="space-y-4 text-sm text-rose-100/90 leading-relaxed font-light max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                {LOVE_LETTER_ANTJE.bodyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-rose-500/30 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-xs text-rose-300/80 italic">{LOVE_LETTER_ANTJE.closing}</p>
                  <p className="text-sm font-serif font-bold text-rose-200">{LOVE_LETTER_ANTJE.signature}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLetter}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-rose-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{isCopied ? 'Copied Letter' : 'Copy Text'}</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-medium shadow-md hover:scale-105 transition-transform"
                  >
                    Keep in Heart ❤️
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

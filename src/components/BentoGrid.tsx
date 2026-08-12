import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HeartHandshake, Brain, Compass, Crown, Heart, X } from 'lucide-react';
import { BENTO_ITEMS } from '../data/romanticContent';
import { BentoItem } from '../types';

const ICON_MAP: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6 text-amber-300" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-rose-400" />,
  Brain: <Brain className="w-6 h-6 text-purple-400" />,
  Compass: <Compass className="w-6 h-6 text-pink-400" />,
  Crown: <Crown className="w-6 h-6 text-amber-400" />,
};

export const BentoGrid: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<BentoItem | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto text-white relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Heart size={14} className="fill-rose-400" /> Bento Box Celebration
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-white">
          Why You Are Extraordinary
        </h2>
        <p className="text-sm sm:text-base text-rose-200/70 mt-3">
          A collection of tiny reasons why Antje makes the world a thousand times warmer and brighter.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BENTO_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setSelectedItem(item)}
            className={`cursor-pointer relative group rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/15 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-300 ${
              item.colSpan || ''
            }`}
          >
            {/* Background Gradient Accent */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
            />

            {/* Glowing Corner Badge */}
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-inner">
                {ICON_MAP[item.iconName]}
              </div>
              <span className="text-[10px] text-rose-300/80 uppercase tracking-widest bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
                👉 Click to read
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif font-bold text-rose-100 mb-1">
              {item.title}
            </h3>
            <p className="text-xs text-rose-300/90 font-medium tracking-wide mb-3">
              {item.subtitle}
            </p>
            <p className="text-sm text-rose-100/70 leading-relaxed">
              {item.description}
            </p>

            {item.quote && (
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-xs italic text-amber-200/90 font-serif">
                  {item.quote}
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Expanded Story Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#1a0f28] border border-rose-500/40 rounded-3xl p-6 sm:p-8 text-white shadow-[0_0_60px_rgba(244,63,94,0.4)]"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-rose-500/20 border border-rose-400/30">
                  {ICON_MAP[selectedItem.iconName]}
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-rose-100">{selectedItem.title}</h3>
                  <p className="text-xs text-rose-300">{selectedItem.subtitle}</p>
                </div>
              </div>

              <div className="my-6 space-y-4 text-sm text-rose-100/90 leading-relaxed">
                <p>{selectedItem.description}</p>
                <p className="p-4 rounded-2xl bg-white/5 border border-white/10 text-rose-200 italic font-serif text-base">
                  {selectedItem.quote || '"Antje brings effortless joy everywhere she goes."'}
                </p>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium text-sm shadow-md hover:scale-[1.02] transition-transform"
              >
                Keep Shining, Antje! ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

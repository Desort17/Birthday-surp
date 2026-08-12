import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Globe, MapPin, Calendar, X } from 'lucide-react';
import { COSMIC_ORBITS } from '../data/romanticContent';
import { MemoryOrbitNode } from '../types';

export const CosmicOrbit: React.FC = () => {
  const [selectedMemory, setSelectedMemory] = useState<MemoryOrbitNode | null>(null);

  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto text-white relative z-10 overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Globe size={14} /> Cosmic Solar System
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-white">
          Antje's Cosmic Orbit of Memories
        </h2>
        <p className="text-sm sm:text-base text-rose-200/70 mt-3">
          You are the central sun that everything revolves around. Tap any orbiting memory planet to discover its story.
        </p>
      </div>

      {/* Orbit Canvas Stage */}
      <div className="relative w-full aspect-square max-w-2xl mx-auto flex items-center justify-center py-10">
        {/* Orbit Rings */}
        {COSMIC_ORBITS.map((node) => (
          <div
            key={`ring-${node.id}`}
            style={{
              width: `${node.orbitRadius * 2}px`,
              height: `${node.orbitRadius * 2}px`,
            }}
            className="absolute rounded-full border border-rose-500/20 pointer-events-none shadow-[0_0_15px_rgba(244,63,94,0.1)]"
          />
        ))}

        {/* Central Star: Antje's Heart */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              '0 0 30px rgba(244,63,94,0.6)',
              '0 0 70px rgba(244,63,94,0.9)',
              '0 0 30px rgba(244,63,94,0.6)',
            ],
          }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-300 p-1 flex items-center justify-center cursor-pointer"
        >
          <div className="w-full h-full rounded-full bg-[#170a21] flex flex-col items-center justify-center text-center p-2 border border-white/20">
            <Heart size={20} className="text-rose-400 fill-rose-500 animate-pulse mb-1" />
            <span className="text-xs font-serif font-bold text-rose-100">Antje</span>
            <span className="text-[9px] text-amber-300 font-mono">Central Star</span>
          </div>
        </motion.div>

        {/* Orbiting Memory Planets */}
        {COSMIC_ORBITS.map((node) => (
          <motion.div
            key={node.id}
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: node.orbitSpeed,
              ease: 'linear',
            }}
            style={{
              width: `${node.orbitRadius * 2}px`,
              height: `${node.orbitRadius * 2}px`,
            }}
            className="absolute rounded-full pointer-events-none flex items-center justify-start"
          >
            {/* Planet Node Button */}
            <motion.button
              whileHover={{ scale: 1.2 }}
              onClick={() => setSelectedMemory(node)}
              className="pointer-events-auto relative -ml-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0.5 shadow-[0_0_20px_rgba(244,63,94,0.8)] border border-white/40 cursor-pointer overflow-hidden transition-transform"
              style={{ backgroundColor: node.color }}
            >
              <img
                src={node.imageUrl}
                alt={node.title}
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Sparkles size={14} className="text-white drop-shadow" />
              </div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Orbit Instruction */}
      <p className="text-center text-xs text-rose-300/70 mt-6 flex items-center justify-center gap-1">
        <span>👉 Click any orbiting memory planet to unseal the memory card</span>
      </p>

      {/* Memory Card Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#1d0e2c] border border-rose-500/40 rounded-3xl p-6 text-white shadow-[0_0_60px_rgba(244,63,94,0.5)] overflow-hidden"
            >
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/10 rounded-full transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 border border-white/10 shadow-md">
                <img
                  src={selectedMemory.imageUrl}
                  alt={selectedMemory.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-amber-300 font-mono mb-1">
                <Calendar size={12} /> {selectedMemory.date}
                {selectedMemory.location && (
                  <>
                    <span>•</span>
                    <MapPin size={12} /> {selectedMemory.location}
                  </>
                )}
              </div>

              <h3 className="text-2xl font-serif font-bold text-rose-100 mb-2">
                {selectedMemory.title}
              </h3>

              <p className="text-sm text-rose-200/90 leading-relaxed mb-6 font-light">
                {selectedMemory.description}
              </p>

              <button
                onClick={() => setSelectedMemory(null)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium text-xs shadow-md hover:scale-[1.02] transition-transform"
              >
                Close Memory Node ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

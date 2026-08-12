import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Heart, MapPin, Sparkles } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/romanticContent';

export const MemoriesTimeline: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-5xl mx-auto text-white relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Calendar size={14} /> Interactive Journey
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-white">
          Our Story Through Time
        </h2>
        <p className="text-sm sm:text-base text-rose-200/70 mt-3">
          Milestones, shared laughter, and quiet moments that paved the way to celebrating Antje today.
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative border-l-2 border-rose-500/30 ml-4 sm:ml-32 space-y-12">
        {TIMELINE_EVENTS.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative pl-6 sm:pl-10 group"
          >
            {/* Timeline Heart Node Marker */}
            <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 border-2 border-[#0d0714] flex items-center justify-center shadow-[0_0_15px_rgba(244,63,94,0.8)] group-hover:scale-125 transition-transform">
              <Heart size={14} className="text-white fill-white" />
            </div>

            {/* Year Label */}
            <div className="hidden sm:block absolute -left-32 top-1 text-right w-24">
              <span className="text-sm font-bold font-mono text-amber-300">{event.year}</span>
              <p className="text-[10px] text-rose-300/70">{event.date}</p>
            </div>

            {/* Event Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/15 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <span className="sm:hidden text-xs font-mono text-amber-300 block mb-1">
                  {event.year} • {event.date}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-rose-100 mb-2">
                  {event.title}
                </h3>
                <p className="text-sm text-rose-200/90 leading-relaxed font-light mb-4">
                  {event.description}
                </p>

                {event.quote && (
                  <p className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs italic text-rose-300 font-serif">
                    {event.quote}
                  </p>
                )}
              </div>

              <div className="aspect-video md:aspect-square rounded-2xl overflow-hidden border border-white/20 shadow-md">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

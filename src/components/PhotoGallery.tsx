import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, X, Plus, Upload, Tag, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/romanticContent';
import { GalleryImage } from '../types';

export const PhotoGallery: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>(GALLERY_IMAGES);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const categories = [
    { id: 'all', label: 'All Pictures' },
    { id: 'flowers', label: '🌸 Flowers & Blooms' },
    { id: 'romantic', label: '💖 Romantic Moments' },
    { id: 'birthday', label: '🎂 Birthday Celebrations' },
    { id: 'aesthetic', label: '✨ Aesthetic Polaroids' },
  ];

  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter((img) => img.category === activeCategory);

  const handleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    // Trigger heart confetti explosion
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#ec4899', '#fb7185', '#ffffff'],
    });

    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
    setImages((prev) =>
      prev.map((img) =>
        img.id === id ? { ...img, likes: img.likes + (likedMap[id] ? -1 : 1) } : img
      )
    );

    if (selectedImage && selectedImage.id === id) {
      setSelectedImage((prev) =>
        prev ? { ...prev, likes: prev.likes + (likedMap[id] ? -1 : 1) } : null
      );
    }
  };

  // Upload custom picture
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    const newImg: GalleryImage = {
      id: `user-img-${Date.now()}`,
      url: imageUrl,
      title: file.name.replace(/\.[^/.]+$/, ''),
      caption: 'A precious photo added directly for Antje\'s special birthday gallery!',
      category: 'aesthetic',
      likes: 1,
      tags: ['Uploaded', 'Special Memory'],
    };

    setImages([newImg, ...images]);
  };

  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto text-white relative z-10">
      {/* Hidden Upload Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />

      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Camera size={14} /> Pinterest Aesthetic Marquee
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-pink-200 to-white">
          Antje's Gallery of Flowers & Romance
        </h2>
        <p className="text-sm sm:text-base text-rose-200/70 mt-3">
          Explore stunning blooms, starlit celebrations, and polaroid snapshots. Click any image to trigger heart confetti!
        </p>
      </div>

      {/* Infinite Horizontal Marquee Strip */}
      <div className="overflow-hidden py-4 mb-12 relative group rounded-2xl bg-black/20 border border-white/10 backdrop-blur-md">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
          className="flex gap-4 w-max"
        >
          {[...images, ...images].map((img, i) => (
            <div
              key={`marquee-${i}`}
              onClick={() => setSelectedImage(img)}
              className="relative w-48 h-32 sm:w-64 sm:h-40 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer border border-white/20 shadow-md group/item"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity flex items-end p-3">
                <p className="text-xs font-semibold text-rose-100 truncate">{img.title}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Category Tabs & Upload Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)] scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-rose-200 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-medium flex items-center gap-2 transition-all shadow-md"
        >
          <Upload size={14} className="text-rose-300" />
          <span>Upload Custom Photo</span>
        </button>
      </div>

      {/* Masonry / Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((img, idx) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelectedImage(img)}
            className="group relative cursor-pointer rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md shadow-lg"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <span className="text-[10px] text-amber-300 font-mono tracking-wider uppercase">
                  {img.category}
                </span>
                <h4 className="text-lg font-bold text-rose-100">{img.title}</h4>
                <p className="text-xs text-rose-200/80 line-clamp-2 mt-1">{img.caption}</p>

                <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-rose-300">
                    <Heart
                      size={14}
                      className={likedMap[img.id] ? 'fill-rose-500 text-rose-500' : ''}
                      onClick={(e) => handleLike(img.id, e)}
                    />
                    <span>{img.likes} likes</span>
                  </div>
                  <span className="text-[10px] text-white/70 bg-white/10 px-2 py-0.5 rounded-full">
                    👉 View Lightbox
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Romantic Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#160d21] border border-rose-500/40 rounded-3xl overflow-hidden text-white shadow-[0_0_80px_rgba(244,63,94,0.5)] grid grid-cols-1 md:grid-cols-2"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 p-2 text-rose-300 hover:text-white bg-black/50 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="relative aspect-square md:aspect-auto w-full h-full bg-black">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-[#1a0f28] to-[#12081d]">
                <div>
                  <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-rose-100 mt-1">
                    {selectedImage.title}
                  </h3>
                  <p className="text-sm text-rose-200/90 mt-4 leading-relaxed font-light">
                    {selectedImage.caption}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-6">
                    {selectedImage.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-white/5 border border-white/10 text-rose-300 px-2.5 py-1 rounded-full flex items-center gap-1"
                      >
                        <Tag size={10} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => handleLike(selectedImage.id)}
                    className="flex items-center gap-2 py-2.5 px-5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium text-xs shadow-md hover:scale-105 transition-transform"
                  >
                    <Heart
                      size={16}
                      className={likedMap[selectedImage.id] ? 'fill-white' : ''}
                    />
                    <span>{likedMap[selectedImage.id] ? 'Loved!' : 'Send Heart Confetti!'} ({selectedImage.likes})</span>
                  </button>

                  <p className="text-[10px] text-rose-300/60">Dedicated to Antje 💖</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

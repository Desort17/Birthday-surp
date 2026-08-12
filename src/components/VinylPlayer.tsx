import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc, Play, Pause, SkipForward, Volume2, VolumeX, Upload, Music, Sparkles, ChevronDown, Heart } from 'lucide-react';
import { SONG_PRESETS } from '../data/romanticContent';
import { SongTrack } from '../types';

export const VinylPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [playlist, setPlaylist] = useState<SongTrack[]>(SONG_PRESETS);
  const [isExpanded, setIsExpanded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeText, setCurrentTimeText] = useState('0:00');
  const [durationText, setDurationText] = useState('3:45');

  const currentTrack = playlist[currentTrackIndex] || playlist[0];

  // Ref for audio element & Web Audio synth engine
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthOscRef = useRef<OscillatorNode | null>(null);
  const synthGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<any>(null);

  // Initialize Web Audio Synth for romantic melody fallback
  const startSynthMelody = () => {
    try {
      if (!synthCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        synthCtxRef.current = new AudioCtx();
      }

      if (synthCtxRef.current.state === 'suspended') {
        synthCtxRef.current.resume();
      }

      const ctx = synthCtxRef.current;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(isMuted ? 0 : volume * 0.15, ctx.currentTime);
      gain.connect(ctx.destination);
      synthGainRef.current = gain;

      // Romantic chord notes sequence (Cmaj7 -> Am7 -> Fmaj7 -> G7)
      const notes = [261.63, 329.63, 392.00, 493.88, 440.00, 523.25, 349.23, 392.00]; // frequencies
      let noteIdx = 0;

      const playNextNote = () => {
        if (!synthCtxRef.current || synthCtxRef.current.state === 'closed') return;

        const osc = ctx.createOscillator();
        osc.type = 'sine'; // soft piano-like sine
        osc.frequency.setValueAtTime(notes[noteIdx % notes.length], ctx.currentTime);

        const noteGain = ctx.createGain();
        noteGain.gain.setValueAtTime(0, ctx.currentTime);
        noteGain.gain.linearRampToValueAtTime(0.08 * (isMuted ? 0 : volume), ctx.currentTime + 0.1);
        noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        osc.connect(noteGain);
        noteGain.connect(gain);

        osc.start();
        osc.stop(ctx.currentTime + 1.2);

        noteIdx++;
      };

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(playNextNote, 1200);
    } catch (e) {
      console.warn('Audio synth initialized fallback', e);
    }
  };

  const stopSynthMelody = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (synthGainRef.current && synthCtxRef.current) {
      try {
        synthGainRef.current.gain.setValueAtTime(0, synthCtxRef.current.currentTime);
      } catch (e) {}
    }
  };

  // Play / Pause handler
  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current && currentTrack.audioUrl) {
        audioRef.current.pause();
      }
      stopSynthMelody();
    } else {
      setIsPlaying(true);
      if (currentTrack.audioUrl && audioRef.current) {
        audioRef.current.play().catch(() => {
          // If HTML5 audio fails, use web audio synth
          startSynthMelody();
        });
      } else {
        startSynthMelody();
      }
    }
  };

  // Handle uploaded audio files
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    const newTrack: SongTrack = {
      id: `uploaded-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      artist: 'Uploaded for Antje',
      album: 'Custom Melody',
      coverUrl: '/src/assets/images/antje_vinyl_cover_1786523421957.jpg',
      audioUrl: fileUrl,
    };

    const newPlaylist = [newTrack, ...playlist];
    setPlaylist(newPlaylist);
    setCurrentTrackIndex(0);
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.src = fileUrl;
      audioRef.current.play().catch((err) => {
        console.log('Audio playback initialized', err);
      });
    }
  };

  const nextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % playlist.length;
    setCurrentTrackIndex(nextIdx);
    setIsPlaying(true);
    setProgress(0);
  };

  // Progress timer simulation for synth or audio track
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextTrack();
            return 0;
          }
          return prev + 0.5;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrackIndex, playlist]);

  // Volume update
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    if (synthGainRef.current && synthCtxRef.current) {
      try {
        synthGainRef.current.gain.setValueAtTime(isMuted ? 0 : volume * 0.15, synthCtxRef.current.currentTime);
      } catch (e) {}
    }
  }, [volume, isMuted]);

  return (
    <>
      {/* Hidden File Input for uploading custom songs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="audio/*"
        className="hidden"
      />

      {/* Hidden Audio Element */}
      {currentTrack.audioUrl && (
        <audio
          ref={audioRef}
          src={currentTrack.audioUrl}
          onEnded={nextTrack}
        />
      )}

      {/* Floating Bottom Docked Player Bar */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="relative group bg-[#180f24]/90 backdrop-blur-md border border-rose-500/30 rounded-2xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-4 text-white"
        >
          {/* Rotating Vinyl Disc */}
          <div
            onClick={() => setIsExpanded(!isExpanded)}
            className="relative cursor-pointer w-12 h-12 rounded-full overflow-hidden border border-rose-400/50 flex-shrink-0 shadow-[0_0_15px_rgba(244,63,94,0.4)]"
          >
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="w-full h-full relative flex items-center justify-center bg-black"
            >
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute w-4 h-4 rounded-full bg-[#180f24] border border-rose-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              </div>
            </motion.div>
          </div>

          {/* Track Info */}
          <div className="cursor-pointer max-w-[140px] sm:max-w-[180px]" onClick={() => setIsExpanded(!isExpanded)}>
            <p className="text-xs font-semibold text-rose-100 truncate">{currentTrack.title}</p>
            <p className="text-[10px] text-rose-300/70 truncate">{currentTrack.artist}</p>

            {/* Audio spectrum animated visualizer bars */}
            <div className="flex items-end gap-0.5 h-3 mt-1">
              {[1, 2, 3, 4, 5, 6].map((bar) => (
                <motion.div
                  key={bar}
                  animate={{
                    height: isPlaying ? [3, Math.random() * 10 + 3, 3] : 3,
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.4 + bar * 0.1,
                  }}
                  className="w-1 bg-rose-400 rounded-full"
                />
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-3">
            <button
              onClick={togglePlay}
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>

            <button
              onClick={nextTrack}
              className="p-1.5 text-rose-200/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              title="Next Track"
            >
              <SkipForward size={16} />
            </button>

            <button
              onClick={() => setIsExpanded(true)}
              className="p-1.5 text-rose-300 hover:text-rose-100 rounded-full transition-colors"
              title="Open Full Vinyl Player"
            >
              <Sparkles size={16} className="text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Expanded Luxury Vinyl Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-gradient-to-b from-[#211231] via-[#160b22] to-[#0d0514] border border-rose-500/30 rounded-3xl p-6 sm:p-8 text-white shadow-[0_0_80px_rgba(244,63,94,0.3)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 p-2 text-rose-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors"
              >
                <ChevronDown size={22} />
              </button>

              <div className="text-center mb-6">
                <span className="text-xs font-semibold tracking-widest text-rose-400 uppercase flex items-center justify-center gap-1.5">
                  <Heart size={12} className="fill-rose-400" /> Floating Vinyl Music Player
                </span>
                <h3 className="text-2xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 to-pink-200 mt-1">
                  Antje's Romantic Melodies
                </h3>
              </div>

              {/* 3D Vinyl Turntable Showcase */}
              <div className="relative my-6 flex justify-center items-center py-4">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-black via-[#1a1024] to-[#2d183f] p-2 shadow-[0_0_40px_rgba(0,0,0,0.9)] border-4 border-rose-900/40 flex items-center justify-center">
                  {/* Vinyl Grooves */}
                  <motion.div
                    animate={{ rotate: isPlaying ? 360 : 0 }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                    className="relative w-full h-full rounded-full bg-[#0a050d] border border-white/10 flex items-center justify-center overflow-hidden"
                  >
                    {/* Groove rings */}
                    <div className="absolute inset-2 rounded-full border border-white/5" />
                    <div className="absolute inset-6 rounded-full border border-white/5" />
                    <div className="absolute inset-10 rounded-full border border-white/5" />
                    <div className="absolute inset-14 rounded-full border border-white/5" />

                    {/* Album Art Center */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-rose-400/80 shadow-inner">
                      <img
                        src={currentTrack.coverUrl}
                        alt={currentTrack.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>

                  {/* Tonearm Needle */}
                  <motion.div
                    animate={{ rotate: isPlaying ? 22 : 0 }}
                    transition={{ duration: 0.8, type: 'spring' }}
                    className="absolute -top-4 right-2 w-24 h-24 pointer-events-none origin-top-right z-10"
                  >
                    <div className="w-20 h-2 bg-gradient-to-r from-slate-400 to-slate-200 rounded-full shadow-md transform rotate-45 border border-slate-600" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.9)]" />
                  </motion.div>
                </div>
              </div>

              {/* Song details */}
              <div className="text-center mb-4">
                <h4 className="text-lg font-bold text-rose-100">{currentTrack.title}</h4>
                <p className="text-xs text-rose-300/80">{currentTrack.artist} • {currentTrack.album}</p>
              </div>

              {/* Scrubbing Progress Bar */}
              <div className="w-full mb-6">
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newProgress = (clickX / rect.width) * 100;
                  setProgress(newProgress);
                }}>
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-400 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.8)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-rose-300/60 mt-1">
                  <span>{currentTimeText}</span>
                  <span>{durationText}</span>
                </div>
              </div>

              {/* Primary Controls */}
              <div className="flex items-center justify-center gap-6 mb-6">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-rose-300 hover:text-white bg-white/5 rounded-full transition-colors"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                <button
                  onClick={togglePlay}
                  className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-600 flex items-center justify-center text-white shadow-[0_0_25px_rgba(244,63,94,0.7)] hover:scale-105 transition-all"
                >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                </button>

                <button
                  onClick={nextTrack}
                  className="p-2 text-rose-300 hover:text-white bg-white/5 rounded-full transition-colors"
                >
                  <SkipForward size={18} />
                </button>
              </div>

              {/* Upload Song Section */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Upload size={14} className="text-rose-400" />
                  <span>Upload Antje's Favorite Song</span>
                </button>

                <div className="text-xs text-rose-300/70 flex items-center gap-1">
                  <Music size={14} /> {playlist.length} Tracks
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

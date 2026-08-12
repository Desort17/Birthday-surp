import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Mic, MicOff, Flame, Sparkles, RefreshCw, Volume2, Heart } from 'lucide-react';

export const BirthdayCakeCandles: React.FC = () => {
  const [candles, setCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [isMicListening, setIsMicListening] = useState(false);
  const [micVolume, setMicVolume] = useState(0);
  const [allExtinguished, setAllExtinguished] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Extinguish a candle
  const extinguishCandle = (index: number) => {
    setCandles((prev) => {
      const updated = [...prev];
      updated[index] = false;
      return updated;
    });
  };

  // Check if all candles blown out
  useEffect(() => {
    if (candles.every((c) => !c) && !allExtinguished) {
      setAllExtinguished(true);

      // Trigger grand fireworks confetti explosion
      const duration = 4 * 1000;
      const animationEnd = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#f43f5e', '#ec4899', '#fbbf24', '#ffffff'],
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#f43f5e', '#ec4899', '#fbbf24', '#ffffff'],
        });

        if (Date.now() < animationEnd) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [candles, allExtinguished]);

  // Reset candles
  const resetCandles = () => {
    setCandles([true, true, true, true, true]);
    setAllExtinguished(false);
  };

  // Toggle microphone listener
  const toggleMic = async () => {
    if (isMicListening) {
      // Stop mic
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      setIsMicListening(false);
      setMicVolume(0);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      setIsMicListening(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setMicVolume(average);

        // Blow out candle if volume threshold reached
        if (average > 45) {
          setCandles((prev) => {
            const litIndex = prev.findIndex((c) => c);
            if (litIndex !== -1) {
              const updated = [...prev];
              updated[litIndex] = false;
              return updated;
            }
            return prev;
          });
        }

        animFrameRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (err) {
      alert('Microphone access denied or unavailable. You can tap/click the candle flames directly to blow them out!');
    }
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <section id="candles-section" className="py-24 px-4 sm:px-6 max-w-5xl mx-auto text-white text-center relative z-10">
      <div className="max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold tracking-widest text-amber-300 uppercase flex items-center justify-center gap-1.5 mb-2">
          <Sparkles size={14} /> Interactive Candle Blowing
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-amber-200 to-white">
          Make a Wish, Antje! 🎂
        </h2>
        <p className="text-sm sm:text-base text-rose-200/80 mt-3">
          Blow into your microphone or tap each flickering candle flame to extinguish them and reveal your birthday wish fireworks!
        </p>
      </div>

      {/* Birthday Cake Display */}
      <div className="relative max-w-md mx-auto my-12 bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(244,63,94,0.3)]">
        {/* Candle Tops Row */}
        <div className="flex justify-center items-end gap-6 sm:gap-8 mb-2 min-h-[90px]">
          {candles.map((isLit, idx) => (
            <div key={idx} className="relative flex flex-col items-center">
              {/* Flame or Smoke */}
              {isLit ? (
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => extinguishCandle(idx)}
                  className="relative cursor-pointer group mb-1"
                >
                  {/* Flame Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 0.95, 1],
                      rotate: [-2, 3, -3, 0],
                    }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="w-5 h-8 rounded-full bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 shadow-[0_0_20px_rgba(251,191,36,0.9)] flex items-center justify-center"
                  >
                    <div className="w-2 h-4 rounded-full bg-white opacity-80" />
                  </motion.div>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [1, 0], y: -20 }}
                  transition={{ duration: 1.5 }}
                  className="text-xs text-slate-300 font-mono mb-1 pointer-events-none"
                >
                  💨 💨
                </motion.div>
              )}

              {/* Candle Stick */}
              <div className="w-3 h-14 bg-gradient-to-b from-rose-300 via-pink-400 to-rose-500 rounded-t-sm shadow-md border-x border-white/20" />
            </div>
          ))}
        </div>

        {/* Cake Layers */}
        <div className="space-y-1.5">
          {/* Top Layer */}
          <div className="h-10 w-3/4 mx-auto bg-gradient-to-r from-rose-400 via-pink-300 to-rose-400 rounded-t-xl border-t-2 border-white/40 shadow-inner flex items-center justify-center">
            <div className="w-full h-2 bg-white/40 rounded-full" />
          </div>

          {/* Middle Layer */}
          <div className="h-14 w-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 rounded-xl border-t-2 border-white/30 p-2 shadow-lg flex items-center justify-between">
            <span className="text-xs font-serif italic text-amber-200">💖 Happy</span>
            <span className="text-xs font-serif font-bold text-white tracking-widest uppercase">Antje</span>
            <span className="text-xs font-serif italic text-amber-200">Birthday 💖</span>
          </div>

          {/* Base Layer */}
          <div className="h-8 w-[105%] -ml-[2.5%] bg-gradient-to-r from-amber-700 via-rose-900 to-amber-700 rounded-b-2xl border-t border-white/20 shadow-2xl flex items-center justify-center">
            <div className="w-full h-1 bg-amber-400/30" />
          </div>
        </div>

        {/* Celebration Banner Popup when all extinguished */}
        {allExtinguished && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-rose-500/30 to-pink-500/30 border border-rose-400/50 backdrop-blur-md"
          >
            <p className="text-lg font-serif font-bold text-amber-200 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin" /> Wish Granted!
            </p>
            <p className="text-xs text-rose-100 mt-1">
              May every star align to fulfill your deepest dreams this year, Antje!
            </p>
          </motion.div>
        )}
      </div>

      {/* Control Buttons (Microphone & Reset) */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={toggleMic}
          className={`px-6 py-3 rounded-full text-xs font-semibold flex items-center gap-2 transition-all shadow-md ${
            isMicListening
              ? 'bg-rose-500 text-white animate-pulse border border-rose-300'
              : 'bg-white/10 hover:bg-white/15 text-rose-200 border border-white/20'
          }`}
        >
          {isMicListening ? <Mic size={16} /> : <MicOff size={16} />}
          <span>{isMicListening ? `Blow into Mic (Vol: ${Math.round(micVolume)})` : 'Enable Blow Mic'}</span>
        </button>

        <button
          onClick={resetCandles}
          className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-rose-200 text-xs font-medium flex items-center gap-2 transition-all"
        >
          <RefreshCw size={14} />
          <span>Relight Candles</span>
        </button>
      </div>

      <p className="text-[11px] text-rose-300/60 mt-4">
        👉 Hint: You can also tap each candle flame directly to blow it out!
      </p>
    </section>
  );
};

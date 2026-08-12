import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Hand } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch capability
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = !!target.closest('button, a, input, select, [data-interactive="true"], .interactive');
        setIsHoveringInteractive(isInteractive);
      }

      // Add trail particle randomly
      if (Math.random() > 0.6) {
        setParticles((prev) => [
          ...prev.slice(-15),
          {
            id: Date.now() + Math.random(),
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 12 + 8,
            opacity: 1,
          },
        ]);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Fade out particles
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({ ...p, opacity: p.opacity - 0.08, y: p.y - 1 }))
          .filter((p) => p.opacity > 0)
      );
    }, 40);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      clearInterval(interval);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Trail particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            left: p.x,
            top: p.y,
            opacity: p.opacity,
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute text-rose-400/70"
        >
          <Heart size={p.size} fill="currentColor" />
        </div>
      ))}

      {/* Main Cursor Circle */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full pointer-events-none z-50"
        animate={{
          x: position.x - (isHoveringInteractive ? 24 : 12),
          y: position.y - (isHoveringInteractive ? 24 : 12),
          scale: isClicking ? 0.7 : isHoveringInteractive ? 1.4 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.1 }}
      >
        <div
          className={`relative rounded-full transition-all duration-300 flex items-center justify-center ${
            isHoveringInteractive
              ? 'w-12 h-12 bg-rose-500/20 backdrop-blur-sm border-2 border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.6)]'
              : 'w-6 h-6 bg-rose-500/40 border border-white/60 shadow-md'
          }`}
        >
          {isHoveringInteractive ? (
            <Hand className="w-5 h-5 text-rose-300 animate-bounce" />
          ) : (
            <div className="w-2 h-2 rounded-full bg-white shadow-sm" />
          )}
        </div>
      </motion.div>
    </div>
  );
};

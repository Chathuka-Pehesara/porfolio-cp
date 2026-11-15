'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '@/lib/soundFx';
import { FastForward, ArrowRight } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Fast, smooth, responsive loading simulation (takes ~2.2s total)
  useEffect(() => {
    const startTime = Date.now();
    const duration = 2200; // 2.2 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(interval);
        setIsReady(true);
        // Automatically enter after a brief ready moment (600ms)
        const autoTimer = setTimeout(() => {
          handleEnter();
        }, 700);
        return () => clearTimeout(autoTimer);
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    soundFx.playWarp();
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  const handleSkip = () => {
    if (isExiting) return;
    setIsExiting(true);
    soundFx.playClick();
    onComplete();
  };

  // Status subtitle based on progress
  const getStatusText = () => {
    if (progress < 35) return 'INITIALIZING SYSTEM CORE';
    if (progress < 70) return 'LOADING SPATIAL ASSETS';
    if (progress < 100) return 'CALIBRATING INTERFACE';
    return 'SYSTEM READY';
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-10 pointer-events-auto select-none overflow-hidden bg-[#0B1018]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(12px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Skip Pill */}
          <div className="w-full flex items-center justify-end z-20">
            <button
              onClick={handleSkip}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-800/60 hover:bg-midnight-700/80 text-[11px] font-mono text-muted hover:text-white transition-all duration-300"
            >
              <span>Skip</span>
              <FastForward className="w-3 h-3 text-muted" />
            </button>
          </div>

          {/* Center Stage: Floating Astronaut GIF + Loading Bar */}
          <div className="my-auto flex flex-col items-center text-center z-30 max-w-sm px-4">
            {/* Astronaut Container with Gentle Zero-G Levitation */}
            <div className="relative mb-6">
              {/* Soft Atmospheric Aura behind Astronaut */}
              <div
                className="absolute inset-0 rounded-full blur-3xl scale-125 pointer-events-none opacity-40"
                style={{
                  background:
                    'radial-gradient(circle, rgba(102, 183, 176, 0.4) 0%, rgba(198, 168, 120, 0.15) 50%, transparent 75%)',
                }}
              />

              <motion.div
                animate={{
                  y: [-8, 8, -8],
                  rotate: [-1.5, 1.5, -1.5],
                }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative w-48 sm:w-56 md:w-64 aspect-[512/410] flex items-center justify-center"
              >
                <Image
                  src="/assets/Gifs/placidplace-astronaut-20286_512.gif"
                  alt="Loading Explorer"
                  fill
                  priority
                  unoptimized
                  className="object-contain filter drop-shadow-[0_0_35px_rgba(102,183,176,0.3)]"
                />
              </motion.div>
            </div>

            {/* Minimalist Loading Bar & Text */}
            <div className="w-full max-w-[260px] sm:max-w-[280px] flex flex-col items-center">
              {/* Status Header & Percentage */}
              <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-widest text-muted uppercase mb-2">
                <span>{getStatusText()}</span>
                <span className="text-teal-accent font-semibold">{progress}%</span>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full h-1 bg-midnight-950/80 rounded-full overflow-hidden border border-ivory-200/10 p-[1px]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-teal-accent via-champagne-accent to-teal-accent shadow-[0_0_10px_rgba(102,183,176,0.5)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                />
              </div>

              {/* Ready Action Button (Fades in if auto-enter is momentarily pending) */}
              {isReady && (
                <motion.button
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleEnter}
                  className="mt-6 flex items-center gap-2 px-5 py-2 rounded-full bg-white text-midnight-950 hover:bg-ivory-200 text-xs font-display font-semibold tracking-wider uppercase shadow-md transition-all duration-300"
                >
                  <span>Enter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Minimal Bottom Brand Attribution */}
          <div className="w-full flex items-center justify-center text-[10px] font-mono text-muted-subtle tracking-widest uppercase z-20">
            <span>CHATHUKA PEHESARA &middot; PORTFOLIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

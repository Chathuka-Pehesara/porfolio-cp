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
    if (progress < 35) return 'PREPARING WORKSPACE';
    if (progress < 75) return 'LOADING PORTFOLIO';
    if (progress < 100) return 'FINISHING SETUP';
    return 'READY';
  };

  const totalSegments = 20;
  const filledSegments = Math.round((progress / 100) * totalSegments);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-10 pointer-events-auto select-none overflow-hidden bg-[#0B1018]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(12px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Skip Control (Fades in cleanly, hides once Enter Portfolio appears) */}
          <div className="w-full flex items-center justify-end z-20 min-h-[40px]">
            <AnimatePresence>
              {!isReady && (
                <motion.button
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, delay: 0.55 }}
                  onClick={handleSkip}
                  onMouseEnter={() => soundFx.playHover()}
                  className="group flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full border border-ivory-200/12 bg-[#0E1520]/90 backdrop-blur-md hover:border-champagne-accent/45 hover:bg-[#151F2C] transition-all duration-300 shadow-sm"
                >
                  <span className="text-[11px] font-mono tracking-wider uppercase text-muted group-hover:text-ivory-200 transition-colors">
                    Skip Intro
                  </span>
                  <span className="w-6 h-6 rounded-full bg-midnight-950/90 border border-ivory-200/10 group-hover:border-champagne-accent/35 flex items-center justify-center transition-colors">
                    <FastForward className="w-3 h-3 text-muted group-hover:text-champagne-accent transition-colors" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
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

            {/* Precision Instrument Loading Gauge */}
            <div className="w-full max-w-[300px] sm:max-w-[320px] flex flex-col items-center">
              <div className="w-full rounded-2xl border border-ivory-200/12 bg-[#0E1520]/90 backdrop-blur-md px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                {/* Status Header & Tabular Percentage */}
                <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-wider mb-2.5">
                  <span className="text-ivory-200/80 font-medium">{getStatusText()}</span>
                  <span className="text-teal-accent font-semibold tabular-nums">
                    {String(progress).padStart(2, '0')}%
                  </span>
                </div>

                {/* Stepped 20-Segment Calibration Track */}
                <div className="w-full flex items-center gap-[3px] p-1.5 rounded-lg bg-[#070B11] border border-ivory-200/8">
                  {Array.from({ length: totalSegments }).map((_, idx) => {
                    const isFilled = idx < filledSegments;
                    const isLeading = idx === filledSegments - 1 && progress < 100;
                    return (
                      <div
                        key={idx}
                        className={`flex-1 h-2.5 rounded-[2px] transition-colors duration-150 ${
                          isLeading
                            ? 'bg-champagne-accent'
                            : isFilled
                            ? 'bg-teal-accent'
                            : 'bg-ivory-200/[0.06]'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Scale Ruler Markers */}
                <div className="w-full flex items-center justify-between text-[9px] font-mono text-muted-subtle/60 mt-2 px-0.5 tabular-nums">
                  <span>00</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>

              {/* Reserved Action Slot (Prevents gauge from jumping when Enter appears at 100%) */}
              <div className="h-14 mt-5 flex items-center justify-center">
                <AnimatePresence>
                  {isReady && (
                    <motion.button
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      onClick={handleEnter}
                      onMouseEnter={() => soundFx.playHover()}
                      className="group flex items-center gap-3 pl-5 pr-2 py-2 rounded-full border border-teal-accent/50 bg-[#151F2C] hover:bg-[#192636] hover:border-teal-accent text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] active:scale-[0.98] transition-all duration-300"
                    >
                      <span className="text-xs font-display font-semibold tracking-wider uppercase text-ivory-200 group-hover:text-white transition-colors">
                        Enter Portfolio
                      </span>
                      <span className="w-7 h-7 rounded-full bg-teal-accent text-midnight-950 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.25} />
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Minimal Bottom Brand Attribution */}
          <div className="w-full flex items-center justify-center text-[10px] font-mono text-muted-subtle tracking-widest uppercase z-20">
            <span>CHATHUKA PEHESARA | PORTFOLIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

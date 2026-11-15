'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { ArrowDown, ExternalLink, Code2, Bot, Film } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { hero } = PORTFOLIO_DATA;
  const [activeTitleIdx, setActiveTitleIdx] = useState(0);

  const firstWordLetters = "CHATHUKA".split("");
  const secondWordLetters = "PEHESARA".split("");

  const cleanTitles = [
    { title: "Full-Stack Developer", icon: Code2, accent: "text-teal-accent" },
    { title: "AI Developer", icon: Bot, accent: "text-champagne-accent" },
    { title: "AI Cinematic Video Creator", icon: Film, accent: "text-ice-accent" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTitleIdx((prev) => (prev + 1) % cleanTitles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [cleanTitles.length]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-8 pt-28 pb-16 overflow-hidden select-none"
    >
      {/* Top Academic Status Badge (Clean typography, no unnecessary dots) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center px-4 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-800/80 backdrop-blur-md mb-8"
      >
        <span className="text-xs font-mono text-muted tracking-wide">
          SLIIT AI Researcher / Cognitive &amp; Full-Stack Systems
        </span>
      </motion.div>

      {/* Main Grid: Typography & Portrait */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center z-10">
        {/* Left Column: Signature Typography & Presentation */}
        <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Word Row 1: CHATHUKA — Explicit 8-column locked grid */}
          <div className="w-full max-w-[560px] grid grid-cols-8 gap-1.5 sm:gap-2 mb-2 sm:mb-2.5">
            {firstWordLetters.map((char, idx) => (
              <motion.div
                key={`first-${idx}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => {
                  soundFx.playHover();
                }}
                className="relative group cursor-pointer aspect-[4/5] flex items-center justify-center"
              >
                <div className="w-full h-full rounded-lg border border-ivory-200/8 bg-midnight-800/75 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1 group-hover:border-teal-accent/40 group-hover:bg-midnight-700/80 shadow-sm overflow-hidden">
                  <span className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white select-none leading-none">
                    {char}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Word Row 2: PEHESARA — Explicit 8-column locked grid, perfectly aligned with row 1 */}
          <div className="w-full max-w-[560px] grid grid-cols-8 gap-1.5 sm:gap-2 mb-6 sm:mb-7">
            {secondWordLetters.map((char, idx) => (
              <motion.div
                key={`second-${idx}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => {
                  soundFx.playHover();
                }}
                className="relative group cursor-pointer aspect-[4/5] flex items-center justify-center"
              >
                <div className="w-full h-full rounded-lg border border-ivory-200/8 bg-midnight-800/75 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1 group-hover:border-champagne-accent/40 group-hover:bg-midnight-700/80 shadow-sm overflow-hidden">
                  <span className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white select-none leading-none">
                    {char}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Rotating Professional Titles (Clean typography, no unnecessary dots) */}
          <div className="h-10 sm:h-11 overflow-hidden flex items-center mb-4">
            <AnimatePresence mode="wait">
              {(() => {
                const CurrentIcon = cleanTitles[activeTitleIdx].icon;
                return (
                  <motion.div
                    key={activeTitleIdx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2.5 text-base sm:text-xl font-display font-medium"
                  >
                    <CurrentIcon className={`w-4 h-4 ${cleanTitles[activeTitleIdx].accent}`} />
                    <span className={cleanTitles[activeTitleIdx].accent}>
                      {cleanTitles[activeTitleIdx].title}
                    </span>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-base sm:text-lg text-muted font-sans font-normal max-w-2xl mb-8 leading-relaxed"
          >
            &ldquo;{hero.tagline}&rdquo;
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <button
              onClick={() => {
                soundFx.playClick();
                onNavigate('projects');
              }}
              className="px-7 py-3 rounded-full bg-teal-accent text-midnight-950 font-display font-semibold text-xs tracking-wider uppercase shadow-sm hover:brightness-105 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center gap-2 group"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onNavigate('contact');
              }}
              className="px-7 py-3 rounded-full border border-ivory-200/12 bg-midnight-800/70 hover:bg-midnight-700 hover:border-champagne-accent/40 text-ivory-200 font-display font-medium text-xs tracking-wider uppercase backdrop-blur-md hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center gap-2"
            >
              <span>Let&apos;s Connect</span>
              <ExternalLink className="w-3.5 h-3.5 text-champagne-accent" />
            </button>
          </motion.div>
        </div>

        {/* Right Column: Studio Portrait in Refined Frame (No decorative status dots) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="lg:col-span-4 flex justify-center relative"
        >
          <div className="relative w-72 sm:w-80 md:w-92 rounded-2xl border border-ivory-200/10 bg-midnight-800/80 backdrop-blur-xl p-3 shadow-xl overflow-hidden group">
            {/* Header Status Bar (Clean typography, removed decorative dot) */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-ivory-200/8 px-2 text-[10px] font-mono text-muted">
              <span>A Little About Me</span>
              <span className="text-muted-subtle">Chathuka Pehesara</span>
            </div>

            {/* Studio Cutout Portrait */}
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-b from-midnight-700 to-midnight-950 flex items-end justify-center">
              <Image
                src={hero.profileStudio}
                alt="Chathuka Pehesara"
                fill
                priority
                sizes="(max-width: 768px) 280px, 384px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-transparent opacity-75" />

              {/* Studio Metadata Strip */}
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-midnight-900/90 backdrop-blur-md border border-ivory-200/10">
                <div className="text-xs font-display font-semibold text-ivory-200">
                  Chathuka Pehesara
                </div>
                <div className="text-[10px] font-mono text-teal-accent">
                  BSc (Hons) AI / SLIIT
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

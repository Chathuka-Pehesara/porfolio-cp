'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { ArrowDown, ExternalLink, Code2, Bot } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { hero } = PORTFOLIO_DATA;

  // Exact name letter boxes preserved
  const firstWordLetters = "CHATHUKA".split("");
  const secondWordLetters = "PEHESARA".split("");

  // Professional roles with Agentic AI & AI/ML Engineering as the primary focus
  const cleanTitles = [
    {
      title: "Agentic AI & AI/ML Engineer",
      icon: Bot,
      accent: "text-teal-accent",
      cursorBg: "bg-teal-accent",
      label: "Primary Role"
    },
    {
      title: "Full-Stack Developer",
      icon: Code2,
      accent: "text-champagne-accent",
      cursorBg: "bg-champagne-accent",
      label: "Secondary Focus"
    }
  ];

  const [activeTitleIdx, setActiveTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect loop
  useEffect(() => {
    const currentFullTitle = cleanTitles[activeTitleIdx].title;
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentFullTitle.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullTitle.slice(0, displayText.length + 1));
        }, 85);
      } else {
        // Full title typed — pause so the user can read it comfortably
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullTitle.slice(0, displayText.length - 1));
        }, 45);
      } else {
        // Finished deleting, transition to next role
        setIsDeleting(false);
        setActiveTitleIdx((prev) => (prev + 1) % cleanTitles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, activeTitleIdx, cleanTitles]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 pb-16 overflow-hidden select-none"
    >
      {/* 1. Professional Identity Eyebrow Badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-800/85 backdrop-blur-md mb-8 sm:mb-10 shadow-sm"
      >
        <span className="text-xs font-mono text-muted tracking-wider">
          Agentic AI &amp; AI/ML Engineer / Full-Stack Developer
        </span>
      </motion.div>

      {/* 2. Main Content & Profile Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center z-10">
        {/* Left Column: Signature Name Typography & Professional Identity */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">

          {/* Word Row 1: CHATHUKA — Explicit 8-column locked grid preserved exactly */}
          <div className="w-full max-w-[560px] grid grid-cols-8 gap-1 sm:gap-1.5 md:gap-2 mb-2 sm:mb-2.5">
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
                <div className="w-full h-full rounded-md sm:rounded-lg border border-ivory-200/8 bg-midnight-800/75 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1 group-hover:border-teal-accent/40 group-hover:bg-midnight-700/80 shadow-sm overflow-hidden">
                  <span className="text-xl xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white select-none leading-none">
                    {char}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Word Row 2: PEHESARA — Explicit 8-column locked grid preserved exactly */}
          <div className="w-full max-w-[560px] grid grid-cols-8 gap-1 sm:gap-1.5 md:gap-2 mb-6 sm:mb-7">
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
                <div className="w-full h-full rounded-md sm:rounded-lg border border-ivory-200/8 bg-midnight-800/75 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1 group-hover:border-champagne-accent/40 group-hover:bg-midnight-700/80 shadow-sm overflow-hidden">
                  <span className="text-xl xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white select-none leading-none">
                    {char}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Role Display with Realistic Typewriter Effect */}
          <div className="min-h-[2.75rem] flex items-center justify-center lg:justify-start mb-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 text-sm sm:text-xl font-display font-medium">
              {(() => {
                const current = cleanTitles[activeTitleIdx];
                const CurrentIcon = current.icon;
                return (
                  <>
                    <CurrentIcon className={`w-4 h-4 sm:w-5 sm:h-5 ${current.accent} shrink-0`} />
                    <span className={`${current.accent} tracking-tight`}>
                      {displayText}
                    </span>
                    {/* Blinking Terminal Cursor */}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className={`inline-block w-[2px] sm:w-[2.5px] h-4 sm:h-5 rounded-full ${current.cursorBg} shrink-0`}
                    />
                    {/* Primary Role Badge (shown when Agentic AI & AI/ML Engineer is active) */}
                    {current.title === "Agentic AI & AI/ML Engineer" && (
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-accent/10 border border-teal-accent/25 text-teal-accent transition-opacity duration-300 ${
                          displayText.length >= 2 ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        Primary Role
                      </span>
                    )}
                  </>
                );
              })()}
            </div>
          </div>

          {/* Exact Personal Statement (Preserved without generic marketing language) */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-base sm:text-lg text-ivory-200/90 font-sans font-light max-w-2xl mb-8 sm:mb-9 leading-relaxed"
          >
            &ldquo;{hero.tagline}&rdquo;
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
          >
            <button
              onClick={() => {
                soundFx.playClick();
                onNavigate('projects');
              }}
              className="px-7 py-3 rounded-full bg-teal-accent text-midnight-950 font-display font-semibold text-xs tracking-wider uppercase shadow-md hover:brightness-105 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center gap-2 group"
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

        {/* Right Column: Refined Profile Card with Subtle Teal Ambient Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="lg:col-span-5 xl:col-span-5 flex justify-center relative"
        >
          {/* Subtle Ambient Teal Halo behind Card */}
          <div className="absolute -inset-2 sm:-inset-3 rounded-3xl bg-teal-accent/12 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none -z-10" />

          {/* Profile Card Container */}
          <div className="group relative w-full max-w-[290px] sm:max-w-[320px] md:max-w-[350px] rounded-2xl border border-ivory-200/12 bg-midnight-800/85 backdrop-blur-xl p-2.5 sm:p-3 shadow-2xl transition-all duration-500 hover:border-teal-accent/35">
            {/* Header Status Bar (Clean Professional Identification) */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-ivory-200/8 px-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono font-medium text-ivory-200 tracking-wide">
                  Developer Profile
                </span>
              </div>
              <span className="text-[10px] font-mono text-muted tracking-wide">
                SLIIT
              </span>
            </div>

            {/* Studio Cutout Portrait Viewport */}
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-b from-[#131E2E] via-midnight-800 to-midnight-950 flex items-end justify-center">
              {/* Centered Portrait with Natural Headroom Free Space */}
              <Image
                src={hero.profileStudio}
                alt="Chathuka Pehesara"
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 380px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Bottom Vignette for Balanced Text Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/30 to-transparent pointer-events-none" />

              {/* Information Panel at Bottom - Zero Overlap Layout */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 p-3 rounded-xl bg-midnight-950/90 backdrop-blur-xl border border-ivory-200/10 shadow-2xl flex flex-col gap-1.5">
                {/* Line 1: Full Name & Location Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-display font-semibold text-white tracking-wide truncate">
                    Chathuka Pehesara
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-midnight-800/90 border border-ivory-200/10 text-[10px] font-mono text-muted tracking-wide shrink-0">
                    Galle, LK
                  </span>
                </div>

                {/* Line 2: Degree & University on Dedicated Line */}
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-teal-accent">
                  <span className="text-teal-accent truncate">BSc (Hons) AI</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

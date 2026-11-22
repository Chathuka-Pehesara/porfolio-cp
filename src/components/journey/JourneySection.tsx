'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { GraduationCap, Briefcase, Calendar, MapPin } from 'lucide-react';

export const JourneySection: React.FC = () => {
  const { journey } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<'education' | 'experience'>('education');

  const currentItems = activeTab === 'education' ? journey.education : journey.experience;

  return (
    <section
      id="journey"
      className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-champagne-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Calendar className="w-3.5 h-3.5 text-champagne-accent" />
          <span>05 / Trajectory</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          The Evolutionary Journey
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Academic foundation in Artificial Intelligence at SLIIT alongside commercial client and distribution management.
        </p>
      </div>

      {/* Dual Mode Switcher */}
      <div className="flex items-center justify-center sm:justify-start mb-14">
        <div className="relative p-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 backdrop-blur-xl flex items-center shadow-md">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('education');
            }}
            className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
              activeTab === 'education'
                ? 'text-teal-accent font-medium'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            {activeTab === 'education' && (
              <motion.div
                layoutId="journeyTabRefined"
                className="absolute inset-0 rounded-full bg-teal-accent/15 border border-teal-accent/30"
                transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              />
            )}
            <GraduationCap className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Academic Pathway</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('experience');
            }}
            className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
              activeTab === 'experience'
                ? 'text-champagne-accent font-medium'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            {activeTab === 'experience' && (
              <motion.div
                layoutId="journeyTabRefined"
                className="absolute inset-0 rounded-full bg-champagne-accent/15 border border-champagne-accent/30"
                transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              />
            )}
            <Briefcase className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Commercial Experience</span>
          </button>
        </div>
      </div>

      {/* Timeline Node Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="relative max-w-4xl"
        >
          {/* Stylized Roadmap Flight Path Spine (Multi-Layer Telemetry Line) */}
          <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-0 bottom-0 w-8 pointer-events-none flex justify-center z-0">
            {/* 1. Ambient Glow Beam */}
            <div className="absolute inset-y-0 w-[4px] bg-gradient-to-b from-teal-accent/30 via-champagne-accent/20 to-teal-accent/5 blur-[2px]" />

            {/* 2. Main Precision Luminous Core Vector Line */}
            <div className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-teal-accent via-champagne-accent/70 to-transparent shadow-[0_0_10px_rgba(20,184,166,0.6)]" />

            {/* 3. Secondary Dashed Telemetry Flight Guide */}
            <div className="absolute inset-y-0 translate-x-[5px] w-[1px] border-r border-dashed border-teal-accent/30" />

            {/* 4. Technical Ruler Measurement Ticks along the path */}
            <div className="absolute inset-y-0 w-3.5 bg-[repeating-linear-gradient(to_bottom,transparent,transparent_18px,rgba(245,208,169,0.3)_18px,rgba(245,208,169,0.3)_20px)] opacity-70" />

            {/* 5. Animated Luminous Pulse traveling down the roadmap */}
            <motion.div
              className="absolute w-[3px] h-28 bg-gradient-to-b from-transparent via-teal-accent to-transparent shadow-[0_0_14px_rgba(20,184,166,0.9)]"
              animate={{
                top: ['-10%', '100%'],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />

            {/* 6. Top Origin Terminal Starship Crosshair */}
            <div className="absolute top-0 -translate-y-1/2 flex items-center justify-center">
              <div className="w-2.5 h-2.5 border border-teal-accent/70 bg-midnight-950 rotate-45 flex items-center justify-center shadow-[0_0_6px_rgba(20,184,166,0.6)]">
                <div className="w-1 h-1 bg-teal-accent" />
              </div>
            </div>

            {/* 7. Bottom Horizon Waypoint Terminal */}
            <div className="absolute bottom-0 translate-y-1/2 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-champagne-accent/50 shadow-[0_0_6px_rgba(245,208,169,0.7)]" />
            </div>
          </div>

          <div className="space-y-10">
            {currentItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative pl-14 sm:pl-18 group"
              >
                {/* Node Checkpoint (Aligned directly on the spine) */}
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-2 z-10 flex items-center justify-center">
                  <div className="relative w-6 h-6 rounded-full border border-teal-accent/70 bg-midnight-950 flex items-center justify-center shadow-[0_0_12px_rgba(20,184,166,0.4)]">
                    {/* Subtle radar beacon pulse ring */}
                    <div className="absolute inset-0 rounded-full border border-teal-accent/30 animate-ping opacity-25" />
                    {/* Inner core beacon */}
                    <div className="w-2 h-2 rounded-full bg-teal-accent shadow-[0_0_8px_rgba(20,184,166,0.9)]" />
                  </div>
                </div>

                {/* Timeline Card */}
                <div className="p-7 sm:p-9 rounded-2xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl hover:border-teal-accent/40 transition-all duration-300 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="px-3 py-0.5 rounded-full bg-teal-accent/10 border border-teal-accent/25 text-teal-accent text-xs font-mono">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-muted-subtle tracking-wider uppercase">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-ivory-200 mb-1.5 group-hover:text-teal-accent transition-colors">
                    {item.title}
                  </h3>

                  <div className="text-xs font-mono text-champagne-accent mb-4 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.organization} — Colombo, Sri Lanka</span>
                  </div>

                  <p className="text-sm sm:text-base text-muted font-sans leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-ivory-200/8">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-midnight-700/60 border border-ivory-200/8 text-xs font-mono text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, Compass, ArrowUpRight } from 'lucide-react';
import { soundFx } from '@/lib/soundFx';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onReplayIntro?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onReplayIntro,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) {
        setScrollProgress((scrollY / winHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    soundFx.playClick();
    onNavigate(id);
    setMobileOpen(false);
  };

  const toggleSound = () => {
    const active = soundFx.toggleMute();
    setIsMuted(!active);
  };

  return (
    <>
      {/* Refined Thin Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[90] bg-transparent pointer-events-none">
        <motion.div
          className="h-full bg-teal-accent/80"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Header */}
      <header className="fixed top-4 md:top-6 left-0 right-0 z-40 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between pointer-events-none">
        {/* Brand Identity Label */}
        <div
          onClick={() => handleNavClick('hero')}
          className="pointer-events-auto cursor-pointer flex items-center gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-ivory-200/12 bg-[#0B111A]/85 backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:border-ivory-200/25 transition-all duration-300 group"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleNavClick('hero');
          }}
          aria-label="Navigate to Home"
        >
          <span className="font-display font-semibold tracking-normal text-xs sm:text-sm text-ivory-200 group-hover:text-white transition-colors">
            Chathuka Pehesara
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono text-muted border-l border-ivory-200/12 pl-2.5">
            Agentic AI | Full-Stack
          </span>
        </div>

        {/* Center Desktop Navigation Dock */}
        <nav
          role="navigation"
          aria-label="Main Navigation"
          className={`pointer-events-auto hidden lg:flex items-center gap-0.5 p-1.5 rounded-full border transition-all duration-500 ${
            scrolled
              ? 'border-ivory-200/15 bg-[#0B111A]/95 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_38px_rgba(0,0,0,0.5)]'
              : 'border-ivory-200/12 bg-[#0B111A]/80 backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_28px_rgba(0,0,0,0.35)]'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundFx.playHover()}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-xs font-sans tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-accent/60 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-muted hover:text-ivory-200 hover:bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-[#182332] border border-ivory-200/15 shadow-sm flex items-end justify-center"
                    transition={{ type: 'spring', damping: 28, stiffness: 340 }}
                  >
                    <span className="w-4 h-[2px] rounded-full bg-teal-accent mb-[1px]" />
                  </motion.div>
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls: Sound Toggle, Replay Intro & Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Sound Toggle with Hover Tooltip */}
          <div className="relative group/sound">
            <button
              onClick={toggleSound}
              aria-label={isMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/12 bg-[#0B111A]/85 backdrop-blur-md hover:border-ivory-200/25 text-muted hover:text-ivory-200 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent/50"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-teal-accent" />}
            </button>
            {/* Desktop Tooltip */}
            <div className="hidden sm:block absolute top-full right-0 mt-2 pointer-events-none opacity-0 group-hover/sound:opacity-100 transition-opacity duration-200 z-50">
              <div className="px-2.5 py-1 rounded-lg bg-midnight-950/95 border border-ivory-200/10 text-[10px] font-mono text-ivory-200 whitespace-nowrap shadow-xl">
                {isMuted ? 'Sound: Muted (Click to enable audio feedback)' : 'Sound: Active (Click to mute)'}
              </div>
            </div>
          </div>

          {/* Intro Replay Compass with Hover Tooltip */}
          {onReplayIntro && (
            <div className="relative group/compass hidden sm:block">
              <button
                onClick={onReplayIntro}
                aria-label="Replay Cinematic Intro Experience"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/12 bg-[#0B111A]/85 backdrop-blur-md hover:border-ivory-200/25 text-muted hover:text-champagne-accent transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-accent/50"
              >
                <Compass className="w-4 h-4" />
              </button>
              {/* Desktop Tooltip */}
              <div className="absolute top-full right-0 mt-2 pointer-events-none opacity-0 group-hover/compass:opacity-100 transition-opacity duration-200 z-50">
                <div className="px-2.5 py-1 rounded-lg bg-midnight-950/95 border border-ivory-200/10 text-[10px] font-mono text-ivory-200 whitespace-nowrap shadow-xl">
                  Replay cinematic intro experience
                </div>
              </div>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/10 bg-midnight-900/80 backdrop-blur-md hover:border-teal-accent/40 text-ivory-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent/50"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 lg:hidden bg-midnight-900/98 backdrop-blur-2xl overflow-y-auto flex flex-col justify-between px-6 sm:px-8 pt-24 pb-10"
          >
            <div className="text-xs font-mono text-teal-accent tracking-wider uppercase mb-6">
              Navigation
            </div>
            <div className="flex flex-col gap-3">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-xl font-display font-medium tracking-normal flex items-center justify-between py-2.5 border-b border-ivory-200/5 ${
                      isActive ? 'text-teal-accent font-semibold' : 'text-muted hover:text-ivory-200'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 ${
                        isActive ? 'text-teal-accent' : 'text-ivory-200/20'
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-ivory-200/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-muted-subtle">
              <span>Chathuka Pehesara</span>
              {onReplayIntro && (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="inline-flex items-center gap-1.5 text-champagne-accent hover:text-white transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Replay Intro</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

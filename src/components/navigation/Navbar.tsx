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
    { id: 'creations', label: 'Creations' },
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
          className="h-full bg-gradient-to-r from-teal-accent via-champagne-accent to-ice-accent opacity-80"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Header */}
      <header className="fixed top-4 md:top-6 left-0 right-0 z-40 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between pointer-events-none">
        {/* Brand Label (No unnecessary decorative dot) */}
        <div
          onClick={() => handleNavClick('hero')}
          className="pointer-events-auto cursor-pointer flex items-center gap-2.5 px-4 py-2 rounded-full border border-ivory-200/10 bg-midnight-900/80 backdrop-blur-xl shadow-lg hover:border-teal-accent/40 transition-all duration-300 group"
        >
          <span className="font-display font-semibold tracking-normal text-sm text-ivory-200">
            Chathuka Pehesara
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono text-muted border-l border-ivory-200/10 pl-2.5">
            AI / Full-Stack
          </span>
        </div>

        {/* Center Desktop Navigation Pill */}
        <nav
          className={`pointer-events-auto hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full border transition-all duration-500 shadow-xl ${
            scrolled
              ? 'border-ivory-200/12 bg-midnight-800/90 backdrop-blur-xl'
              : 'border-ivory-200/8 bg-midnight-900/60 backdrop-blur-lg'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundFx.playHover()}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-sans tracking-normal transition-all duration-300 ${
                  isActive
                    ? 'text-teal-accent font-medium'
                    : 'text-muted hover:text-ivory-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-teal-accent/10 border border-teal-accent/25"
                    transition={{ type: 'spring', damping: 25, stiffness: 280 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls: Sound Toggle, Replay Intro & Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={isMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
            title={isMuted ? 'Enable subtle UI sound effects' : 'Mute sound effects'}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/10 bg-midnight-900/80 backdrop-blur-md hover:border-teal-accent/40 text-muted hover:text-teal-accent transition-all duration-300"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-teal-accent" />}
          </button>

          {/* Intro Replay Compass */}
          {onReplayIntro && (
            <button
              onClick={onReplayIntro}
              title="Re-open Opening Dimensional Portal"
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/10 bg-midnight-900/80 backdrop-blur-md hover:border-champagne-accent/40 text-muted hover:text-champagne-accent transition-all duration-300"
            >
              <Compass className="w-4 h-4" />
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-ivory-200/10 bg-midnight-900/80 backdrop-blur-md hover:border-teal-accent/40 text-ivory-200"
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
            className="fixed inset-0 z-30 lg:hidden bg-midnight-900/98 backdrop-blur-2xl flex flex-col justify-center px-8 py-16"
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
                      isActive ? 'text-teal-accent' : 'text-muted hover:text-ivory-200'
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

            <div className="mt-10 pt-6 border-t border-ivory-200/10 flex items-center justify-between text-xs font-mono text-muted-subtle">
              <span>Chathuka Pehesara</span>
              <span>SLIIT AI — Colombo</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

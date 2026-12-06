'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import {
  Code2,
  Layers,
  Server,
  Terminal,
  Database,
  HardDrive,
  Box,
  Network,
  Activity,
  Cpu,
  GitFork,
  Sparkles,
  Share2,
  Workflow,
  Eye,
  Film,
  Video,
  Maximize2,
  Sliders,
  Wand2,
  Volume2,
  Orbit,
} from 'lucide-react';

export const SkillsGalaxy: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategoryId, setActiveCategoryId] = useState('agentic-ai-ml');
  const [activeSubsectionId, setActiveSubsectionId] = useState('agentic-ai');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeCategory =
    skills.find((c) => c.id === activeCategoryId) || skills[0];

  const activeSubsection = activeCategory.subsections?.find(
    (s) => s.id === activeSubsectionId
  ) || activeCategory.subsections?.[0];

  const totalNodesCount = activeCategory.subsections
    ? activeCategory.subsections.reduce((sum, sub) => sum + sub.skills.length, 0)
    : activeCategory.skills.length;

  const getTechIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-teal-accent" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-teal-accent" />;
      case 'Server':
        return <Server className="w-4 h-4 text-teal-accent" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-teal-accent" />;
      case 'Database':
        return <Database className="w-4 h-4 text-teal-accent" />;
      case 'HardDrive':
        return <HardDrive className="w-4 h-4 text-teal-accent" />;
      case 'Box':
        return <Box className="w-4 h-4 text-teal-accent" />;
      case 'Network':
        return <Network className="w-4 h-4 text-teal-accent" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-champagne-accent" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-champagne-accent" />;
      case 'GitFork':
        return <GitFork className="w-4 h-4 text-champagne-accent" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-champagne-accent" />;
      case 'Share2':
        return <Share2 className="w-4 h-4 text-champagne-accent" />;
      case 'Workflow':
        return <Workflow className="w-4 h-4 text-champagne-accent" />;
      case 'Eye':
        return <Eye className="w-4 h-4 text-champagne-accent" />;
      case 'Film':
        return <Film className="w-4 h-4 text-ice-accent" />;
      case 'Video':
        return <Video className="w-4 h-4 text-ice-accent" />;
      case 'Maximize2':
        return <Maximize2 className="w-4 h-4 text-ice-accent" />;
      case 'Sliders':
        return <Sliders className="w-4 h-4 text-ice-accent" />;
      case 'Wand2':
        return <Wand2 className="w-4 h-4 text-ice-accent" />;
      case 'Volume2':
        return <Volume2 className="w-4 h-4 text-ice-accent" />;
      default:
        return <Orbit className="w-4 h-4 text-teal-accent" />;
    }
  };

  return (
    <section id="skills" className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-champagne-accent text-xs font-mono tracking-wider uppercase mb-3">
          <span>02 / Technology Galaxy</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Technology Ecosystem
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Explore autonomous Agentic AI architectures, deep learning engineering stacks, and scalable full-stack systems.
        </p>
      </div>

      {/* 3 Domain Selectors — Centered Compact Segmented Tab Dock */}
      <div className="flex justify-center mb-8 sm:mb-9">
        <div
          role="tablist"
          aria-label="Technology Ecosystem Domains"
          className="flex flex-col sm:inline-flex sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center w-full sm:w-auto p-1.5 rounded-2xl border border-ivory-200/10 bg-[#0B111A]/90 backdrop-blur-md gap-1.5 shadow-sm"
        >
          {skills.map((category) => {
            const isSelected = activeCategoryId === category.id;
            const DomainIcon =
              category.id === 'agentic-ai-ml'
                ? Cpu
                : category.id === 'development'
                ? Code2
                : Film;

            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategoryId(category.id);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`relative flex items-center justify-center sm:justify-start gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-medium tracking-wide transition-colors duration-200 ${
                  isSelected
                    ? 'text-white'
                    : 'text-muted hover:text-ivory-200'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeDomainTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#162130] border border-ivory-200/12 shadow-sm"
                  />
                )}
                <DomainIcon
                  className={`relative z-10 w-4 h-4 shrink-0 transition-colors ${
                    isSelected ? 'text-teal-accent' : 'text-muted'
                  }`}
                  strokeWidth={1.75}
                />
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategoryId}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-2xl sm:rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl p-4 sm:p-8 lg:p-10 shadow-xl"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-8 border-b border-ivory-200/8 gap-4">
            <div>
              <div className="text-xs font-mono text-teal-accent uppercase tracking-wider">
                Active Domain / {activeCategory.name}
              </div>
              <div className="text-sm font-sans text-muted mt-1">
                {activeCategory.description}
              </div>
            </div>
            <div className="text-xs font-mono text-muted-subtle">
              {totalNodesCount} Technology Nodes
            </div>
          </div>

          {/* Render Tabbed Subsections if defined (e.g. Agentic AI & AI/ML Engineering) */}
          {activeCategory.subsections && activeCategory.subsections.length > 0 && activeSubsection ? (
            <div>
              {/* Subsection Tab Switcher */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 mb-6">
                {activeCategory.subsections.map((sub) => {
                  const isTabActive = activeSubsection.id === sub.id;
                  const isTeal = sub.accent === 'teal';
                  return (
                    <button
                      key={sub.id}
                      onClick={() => {
                        soundFx.playClick();
                        setActiveSubsectionId(sub.id);
                      }}
                      onMouseEnter={() => soundFx.playHover()}
                      className={`relative flex items-center justify-center sm:justify-start px-3.5 sm:px-4 py-2.5 rounded-xl border text-[11px] sm:text-xs font-mono tracking-wider transition-all duration-300 ${
                        isTabActive
                          ? isTeal
                            ? 'border-teal-accent/55 bg-[#151F2C] text-teal-accent shadow-sm'
                            : 'border-champagne-accent/55 bg-[#1C1B1A] text-champagne-accent shadow-sm'
                          : 'border-ivory-200/10 bg-[#0E1520]/80 text-muted hover:text-ivory-200 hover:bg-[#131C29] hover:border-ivory-200/20'
                      }`}
                    >
                      <span className="uppercase font-semibold">{sub.code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Subsection Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSubsection.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Subsection Skills Grid (4 columns, single clean row on desktop) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {activeSubsection.skills.map((skill, idx) => {
                      const isTeal = activeSubsection.accent === 'teal';
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                          onMouseEnter={() => {
                            soundFx.playHover();
                            setHoveredSkill(skill.name);
                          }}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`relative p-5 rounded-xl border border-ivory-200/8 bg-midnight-900/60 transition-all duration-300 flex flex-col justify-between group cursor-default shadow-sm ${
                            isTeal
                              ? 'hover:border-teal-accent/50 hover:bg-midnight-800/80'
                              : 'hover:border-champagne-accent/50 hover:bg-midnight-800/80'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3.5">
                              <div className="w-9 h-9 rounded-lg border border-ivory-200/10 bg-midnight-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                                {getTechIcon(skill.icon)}
                              </div>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-ivory-200/5 border border-ivory-200/8 text-muted">
                                {skill.level}
                              </span>
                            </div>
                            <h5
                              className={`text-sm font-display font-bold text-ivory-200 transition-colors mb-1 ${
                                isTeal ? 'group-hover:text-teal-accent' : 'group-hover:text-champagne-accent'
                              }`}
                            >
                              {skill.name}
                            </h5>
                            <p className="text-xs text-muted font-sans leading-relaxed">
                              {skill.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-ivory-200/5 flex items-center justify-between text-[10px] font-mono text-muted-subtle">
                            <span>{isTeal ? 'Agent Node' : 'Neural Node'}</span>
                            <span
                              className={`transition-colors font-mono ${
                                isTeal
                                  ? 'text-teal-accent/60 group-hover:text-teal-accent'
                                  : 'text-champagne-accent/60 group-hover:text-champagne-accent'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            /* Standard Staggered Skills Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeCategory.skills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onMouseEnter={() => {
                    soundFx.playHover();
                    setHoveredSkill(skill.name);
                  }}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="relative p-5 rounded-xl border border-ivory-200/8 bg-midnight-900/60 hover:border-teal-accent/50 hover:bg-midnight-800/80 transition-all duration-300 flex flex-col justify-between group cursor-default shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-9 h-9 rounded-lg border border-ivory-200/10 bg-midnight-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {getTechIcon(skill.icon)}
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-ivory-200/5 border border-ivory-200/8 text-muted">
                        {skill.level}
                      </span>
                    </div>
                    <h4 className="text-sm font-display font-bold text-ivory-200 group-hover:text-teal-accent transition-colors mb-1">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-muted font-sans leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-ivory-200/5 flex items-center justify-between text-[10px] font-mono text-muted-subtle">
                    <span>Orbital Node</span>
                    <span className="text-teal-accent/60 group-hover:text-teal-accent transition-colors font-mono">0{idx + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

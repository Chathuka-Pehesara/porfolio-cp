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
  const [activeCategoryId, setActiveCategoryId] = useState('development');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeCategory =
    skills.find((c) => c.id === activeCategoryId) || skills[0];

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
          Interconnected Tech Nodes
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Navigate through production engineering stacks, cognitive deep learning frameworks, and generative digital cinema systems.
        </p>
      </div>

      {/* 3 Domain Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {skills.map((category) => {
          const isSelected = activeCategoryId === category.id;
          return (
            <button
              key={category.id}
              onClick={() => {
                soundFx.playClick();
                setActiveCategoryId(category.id);
              }}
              onMouseEnter={() => soundFx.playHover()}
              className={`relative text-left p-6 rounded-2xl border transition-all duration-400 overflow-hidden group ${
                isSelected
                  ? 'border-teal-accent/60 bg-midnight-800/90 shadow-md scale-[1.01]'
                  : 'border-ivory-200/8 bg-midnight-800/40 hover:border-ivory-200/20 hover:bg-midnight-800/60'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-accent to-champagne-accent" />
              )}
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-subtle">
                  {category.badge}
                </span>
              </div>
              <h3
                className={`text-lg font-display font-bold tracking-normal transition-colors ${
                  isSelected ? 'text-ivory-200' : 'text-muted group-hover:text-ivory-200'
                }`}
              >
                {category.name}
              </h3>
              <p className="text-xs text-muted mt-2 line-clamp-2 font-sans leading-relaxed">
                {category.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Category Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategoryId}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl p-6 sm:p-10 shadow-xl"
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
              {activeCategory.skills.length} Deployed Modules
            </div>
          </div>

          {/* Staggered Skills Grid */}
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
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

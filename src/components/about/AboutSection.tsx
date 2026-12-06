'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Globe, Cpu, Video, CheckCircle2, Terminal } from 'lucide-react';
import { soundFx } from '@/lib/soundFx';

// Refined Numerical Stat Counter
const StatCounter: React.FC<{ target: number; display: string; label: string }> = ({
  target,
  display,
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400;
    const steps = 28;
    const stepTime = duration / steps;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div
      ref={ref}
      className="p-6 rounded-2xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-md relative overflow-hidden group hover:border-teal-accent/40 transition-all duration-300"
    >
      <div className="text-3xl sm:text-5xl font-display font-bold text-ivory-200 group-hover:text-teal-accent transition-colors tracking-tight flex items-baseline gap-1">
        <span>{count < 10 ? `0${count}` : count}</span>
      </div>
      <div className="text-xs font-mono text-muted mt-2 tracking-wider uppercase">
        {label}
      </div>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  const { about, projects, openSourceProjects = [], certificates } = PORTFOLIO_DATA;

  const dynamicStatistics = [
    {
      label: 'Projects Completed',
      value: projects.length,
      display: String(projects.length).padStart(2, '0'),
    },
    {
      label: 'Agentic & AI/ML Builds',
      value: projects.filter(
        (p) => p.category === 'AGENTIC AI' || p.category === 'AI & ML'
      ).length,
      display: String(
        projects.filter(
          (p) => p.category === 'AGENTIC AI' || p.category === 'AI & ML'
        ).length
      ).padStart(2, '0'),
    },
    {
      label: 'Open Source Repos',
      value: openSourceProjects.length,
      display: String(openSourceProjects.length).padStart(2, '0'),
    },
    {
      label: 'Certifications & Honors',
      value: certificates.length,
      display: String(certificates.length).padStart(2, '0'),
    },
  ];

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-teal-accent" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-champagne-accent" />;
      case 'Video':
        return <Video className="w-5 h-5 text-ice-accent" />;
      default:
        return <Terminal className="w-5 h-5 text-teal-accent" />;
    }
  };

  return (
    <section id="about" className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3">
          <span>01 / Identity World</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Cognitive Architecture &amp; Digital Craft
        </h2>
      </div>

      {/* Editorial Introduction Box */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative rounded-3xl border border-ivory-200/10 bg-midnight-800/70 backdrop-blur-xl p-5 sm:p-8 lg:p-12 mb-14 overflow-hidden shadow-xl"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="text-xs font-mono text-teal-accent tracking-wider uppercase mb-4">
              AI Engineer | SLIIT Undergraduate
            </div>
            <p className="text-lg sm:text-2xl text-ivory-200 font-sans font-light leading-relaxed mb-6">
              &ldquo;{about.summary}&rdquo;
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-mono text-muted">
              <span className="px-3 py-1 rounded-full bg-midnight-700/60 border border-ivory-200/10 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent" /> Agentic AI Systems
              </span>
              <span className="px-3 py-1 rounded-full bg-midnight-700/60 border border-ivory-200/10 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-champagne-accent" /> AI/ML Engineering
              </span>
              <span className="px-3 py-1 rounded-full bg-midnight-700/60 border border-ivory-200/10 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-ice-accent" /> Full-Stack Development
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-ivory-200/10 pt-6 lg:pt-0 lg:pl-8">
            <div className="text-xs font-mono text-muted-subtle uppercase tracking-wider mb-2">
              Current Focus
            </div>
            <div className="text-sm font-sans text-muted mb-4 leading-relaxed">
              Agentic AI Workflows, Machine Learning &amp; Deep Learning, and Scalable Full-Stack Engineering.
            </div>
            <div className="text-xs font-mono text-teal-accent">
              Location: Galle, Sri Lanka
            </div>
          </div>
        </div>
      </motion.div>

      {/* Core Capabilities Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-14">
        {about.pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.12 }}
            onMouseEnter={() => soundFx.playHover()}
            className="group relative rounded-2xl border border-ivory-200/10 bg-midnight-800/50 backdrop-blur-md p-7 hover:border-teal-accent/40 transition-all duration-400 hover:-translate-y-1 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="w-12 h-12 rounded-xl border border-ivory-200/10 bg-midnight-900 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                {getPillarIcon(pillar.icon)}
              </div>
              <div className="text-xs font-mono text-muted-subtle uppercase tracking-wider mb-1">
                {pillar.role}
              </div>
              <h3 className="text-xl font-display font-bold text-ivory-200 mb-2.5 group-hover:text-teal-accent transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted font-sans leading-relaxed mb-6">
                {pillar.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-ivory-200/8">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-md bg-midnight-700/60 text-[11px] font-mono text-muted border border-ivory-200/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dynamic Numerical Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {dynamicStatistics.map((stat) => (
          <StatCounter
            key={stat.label}
            target={stat.value}
            display={stat.display}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
};

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA, Project } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { Github, Youtube, ArrowUpRight, X, ChevronLeft, ChevronRight, Layers } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    'ALL',
    'AI & MACHINE LEARNING',
    'WEB APPLICATIONS',
    'CREATIVE WORKS',
  ];

  // 3 columns x 2 rows = 6 vertical project cards per view
  const projectsPerPage = 6;

  const filteredProjects =
    selectedCategory === 'ALL'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
  
  // Safe current page clamp
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * projectsPerPage;
  const endIndex = Math.min(startIndex + projectsPerPage, filteredProjects.length);
  const displayedProjects = filteredProjects.slice(startIndex, endIndex);

  const handleCategorySelect = (cat: string) => {
    soundFx.playClick();
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === activePage) return;
    soundFx.playClick();
    setCurrentPage(newPage);
  };

  return (
    <section id="projects" className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Layers className="w-3.5 h-3.5 text-teal-accent" />
          <span>03 / Project Showcase</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Featured Works
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Production full-stack platforms, deep learning neural vision systems, and generative cinema workflows.
        </p>
      </div>

      {/* Category Filter Pills & Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                onMouseEnter={() => soundFx.playHover()}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
                  isActive
                    ? 'border-teal-accent bg-teal-accent/15 text-teal-accent shadow-sm'
                    : 'border-ivory-200/8 bg-midnight-800/40 text-muted hover:text-ivory-200 hover:border-ivory-200/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Counter Tag */}
        <div className="text-xs font-mono text-muted-subtle tracking-wider hidden sm:block">
          Showing <span className="text-ivory-200">{filteredProjects.length}</span> {filteredProjects.length === 1 ? 'project' : 'projects'}
        </div>
      </div>

      {/* 3x2 Grid of Vertical Project Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedCategory}-page-${activePage}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          {displayedProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col rounded-2xl bg-midnight-800/60 border border-ivory-200/10 backdrop-blur-xl overflow-hidden hover:border-teal-accent/40 hover:-translate-y-1.5 transition-all duration-300 shadow-xl shadow-black/30"
            >
              {/* Vertical Card Image Header */}
              <div
                onClick={() => {
                  soundFx.playClick();
                  setActiveModalProject(project);
                }}
                className="relative cursor-pointer aspect-[16/10] w-full bg-midnight-950 overflow-hidden border-b border-ivory-200/8"
              >
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/90 via-midnight-900/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Top Badge: Project Number */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-midnight-900/90 backdrop-blur-md border border-ivory-200/10 text-[10px] font-mono text-teal-accent uppercase tracking-wider">
                  #{project.number}
                </div>

                {/* Top Right: Category Tag */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-midnight-900/85 backdrop-blur-md border border-ivory-200/10 text-[10px] font-mono text-ivory-200/80 uppercase tracking-wider">
                  {project.category === 'AI & MACHINE LEARNING'
                    ? 'AI / ML'
                    : project.category === 'WEB APPLICATIONS'
                    ? 'Web App'
                    : 'Cinema'}
                </div>

                {/* Hover Quick Preview Action */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-midnight-950/50 backdrop-blur-[2px]">
                  <span className="px-3.5 py-1.5 rounded-full bg-ivory-200 text-midnight-950 font-display font-semibold text-xs tracking-wide uppercase flex items-center gap-1.5 shadow-lg">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Vertical Card Body */}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                {/* Title */}
                <h3
                  onClick={() => {
                    soundFx.playClick();
                    setActiveModalProject(project);
                  }}
                  className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-teal-accent transition-colors cursor-pointer line-clamp-1 mb-1"
                >
                  {project.title}
                </h3>

                {/* Subtitle */}
                <div className="text-xs font-mono text-champagne-accent line-clamp-1 mb-3">
                  {project.subtitle}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted font-sans leading-relaxed line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Highlights (Compact 2 bullets) */}
                <div className="space-y-1.5 mb-4">
                  {project.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-muted/90 font-sans">
                      <span className="text-teal-accent font-mono text-xs flex-shrink-0">—</span>
                      <span className="line-clamp-1">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-midnight-700/60 border border-ivory-200/8 text-[11px] font-mono text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-midnight-700/30 text-[10px] font-mono text-muted-subtle">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Footer Action Bar */}
                <div className="pt-3.5 border-t border-ivory-200/8 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight-700/60 hover:bg-midnight-700 border border-ivory-200/10 hover:border-teal-accent/40 text-xs font-mono text-ivory-200 transition-all duration-200"
                        title="View Source Code"
                      >
                        <Github className="w-3.5 h-3.5 text-teal-accent" />
                        <span>Code</span>
                      </a>
                    )}

                    {project.youtubeUrl && (
                      <a
                        href={project.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-champagne-accent/10 hover:bg-champagne-accent/20 border border-champagne-accent/30 text-xs font-mono text-champagne-accent transition-all duration-200"
                        title="Watch Showcase"
                      >
                        <Youtube className="w-3.5 h-3.5 text-champagne-accent" />
                        <span>Watch</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setActiveModalProject(project);
                    }}
                    className="text-xs font-mono text-muted hover:text-teal-accent flex items-center gap-1 transition-colors px-2 py-1.5"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-ivory-200/10">
          {/* Status Counter */}
          <div className="text-xs font-mono text-muted tracking-wider">
            Showing <span className="text-teal-accent font-semibold">{startIndex + 1}</span>–
            <span className="text-teal-accent font-semibold">{endIndex}</span> of{' '}
            <span className="text-ivory-200 font-semibold">{filteredProjects.length}</span> Projects
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            {/* Prev Button */}
            <button
              onClick={() => handlePageChange(activePage - 1)}
              disabled={activePage === 1}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-mono tracking-wider transition-all duration-300 ${
                activePage === 1
                  ? 'border-ivory-200/5 bg-midnight-900/40 text-muted-subtle/50 cursor-not-allowed'
                  : 'border-ivory-200/15 bg-midnight-800/80 text-ivory-200 hover:border-teal-accent hover:text-teal-accent'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Page Number Pills */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isSelected = page === activePage;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-xl text-xs font-mono font-semibold transition-all duration-300 border flex items-center justify-center ${
                      isSelected
                        ? 'border-teal-accent bg-teal-accent/20 text-teal-accent shadow-sm scale-105'
                        : 'border-ivory-200/10 bg-midnight-800/40 text-muted hover:text-ivory-200 hover:border-ivory-200/20'
                    }`}
                  >
                    {page.toString().padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={() => handlePageChange(activePage + 1)}
              disabled={activePage === totalPages}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-mono tracking-wider transition-all duration-300 ${
                activePage === totalPages
                  ? 'border-ivory-200/5 bg-midnight-900/40 text-muted-subtle/50 cursor-not-allowed'
                  : 'border-ivory-200/15 bg-midnight-800/80 text-ivory-200 hover:border-teal-accent hover:text-teal-accent'
              }`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Interactive Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-ivory-200/15 bg-midnight-900 p-6 sm:p-8 shadow-2xl"
            >
              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveModalProject(null);
                }}
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-ivory-200/10 bg-midnight-800 text-ivory-200 flex items-center justify-center hover:bg-midnight-700 transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-xs font-mono text-teal-accent uppercase tracking-wider mb-2">
                Project Detail / #{activeModalProject.number}
              </div>

              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-1.5">
                {activeModalProject.title}
              </h2>
              <div className="text-sm font-mono text-champagne-accent mb-6">
                {activeModalProject.subtitle}
              </div>

              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-ivory-200/10 bg-midnight-950 mb-8">
                <Image
                  src={activeModalProject.imageUrl}
                  alt={activeModalProject.title}
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-4 mb-7">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-subtle">
                  System Overview
                </h4>
                <p className="text-base text-ivory-200/90 font-sans leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              <div className="space-y-3 mb-7">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-subtle">
                  Key Highlights &amp; Capabilities
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted font-sans">
                      <span className="text-teal-accent/70 font-mono text-xs">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-subtle">
                  Technologies Employed
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-midnight-800 border border-ivory-200/10 text-xs font-mono text-teal-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-5 border-t border-ivory-200/10">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-105 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {activeModalProject.youtubeUrl && (
                  <a
                    href={activeModalProject.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-champagne-accent text-midnight-950 font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-105 transition-all"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch On YouTube</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

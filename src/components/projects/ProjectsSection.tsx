'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA, Project } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { Github, Youtube, ArrowUpRight, X, ChevronLeft, ChevronRight, Layers, CheckCircle2, GitPullRequest, FolderGit2 } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const { projects, openSourceProjects = [] } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<'personal' | 'opensource'>('personal');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scroll when modal is open and handle Escape key
  useEffect(() => {
    if (activeModalProject) {
      // Pause Lenis smooth scrolling if active
      const win = window as unknown as { __lenis?: { stop: () => void; start: () => void } };
      win.__lenis?.stop();

      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundFx.playClick();
          setActiveModalProject(null);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        win.__lenis?.start();
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [activeModalProject]);

  const personalCategories = [
    'ALL',
    'AGENTIC AI',
    'AI & ML',
    'WEB APPLICATIONS',
    'CREATIVE WORKS',
  ];

  const openSourceCategories = [
    'ALL',
    'WEB & UI',
    'BACKEND & API',
    'DEVTOOLS & CLI',
    'DOCS & COMMUNITY',
  ];

  const categories = activeTab === 'personal' ? personalCategories : openSourceCategories;
  const activeSourceList = activeTab === 'personal' ? projects : openSourceProjects;

  // 3 columns x 2 rows = 6 vertical project cards per view
  const projectsPerPage = 6;

  const filteredProjects =
    selectedCategory === 'ALL'
      ? activeSourceList
      : activeSourceList.filter((p) => p.category === selectedCategory);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
  
  // Safe current page clamp
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * projectsPerPage;
  const endIndex = Math.min(startIndex + projectsPerPage, filteredProjects.length);
  const displayedProjects = filteredProjects.slice(startIndex, endIndex);

  const handleTabSelect = (tab: 'personal' | 'opensource') => {
    if (tab === activeTab) return;
    soundFx.playClick();
    setActiveTab(tab);
    setSelectedCategory('ALL');
    setCurrentPage(1);
  };

  const handleCategorySelect = (cat: string) => {
    soundFx.playClick();
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const getCategoryLabel = (category: Project['category']) => {
    switch (category) {
      case 'AGENTIC AI':
        return 'Agentic AI';
      case 'AI & ML':
        return 'AI / ML';
      case 'WEB APPLICATIONS':
        return 'Web App';
      case 'CREATIVE WORKS':
        return 'Cinema';
      case 'WEB & UI':
        return 'Web & UI';
      case 'BACKEND & API':
        return 'Backend & API';
      case 'DEVTOOLS & CLI':
        return 'DevTools';
      case 'DOCS & COMMUNITY':
        return 'Community';
      default:
        return category;
    }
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3 shadow-sm">
          <Layers className="w-3.5 h-3.5 text-teal-accent" />
          <span>03 / Project Showcase</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Featured Works
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Agentic AI architectures, machine learning systems, full-stack platforms, and open-source engineering contributions.
        </p>
      </div>

      {/* Primary View Switcher: Centered Segmented Tab Control */}
      <div className="flex justify-center mb-8 sm:mb-9">
        <div
          role="tablist"
          aria-label="Project Showcase Categories"
          className="flex flex-col sm:inline-flex sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center w-full sm:w-auto p-1.5 rounded-2xl border border-ivory-200/10 bg-[#0B111A]/90 backdrop-blur-md gap-1.5 shadow-sm"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'personal'}
            onClick={() => handleTabSelect('personal')}
            onMouseEnter={() => soundFx.playHover()}
            className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-medium tracking-wide transition-colors duration-200 ${
              activeTab === 'personal'
                ? 'text-white'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            {activeTab === 'personal' && (
              <motion.div
                layoutId="activeProjectTabPill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#162130] border border-ivory-200/12 shadow-sm"
              />
            )}
            <FolderGit2
              className={`relative z-10 w-4 h-4 transition-colors ${
                activeTab === 'personal' ? 'text-teal-accent' : 'text-muted'
              }`}
              strokeWidth={1.75}
            />
            <span className="relative z-10">My Projects</span>
            <span
              className={`relative z-10 text-[11px] font-mono px-1.5 py-0.5 rounded-md transition-colors ${
                activeTab === 'personal'
                  ? 'bg-teal-accent/15 text-teal-accent'
                  : 'bg-ivory-200/5 text-muted-subtle'
              }`}
            >
              {projects.length}
            </span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'opensource'}
            onClick={() => handleTabSelect('opensource')}
            onMouseEnter={() => soundFx.playHover()}
            className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-medium tracking-wide transition-colors duration-200 ${
              activeTab === 'opensource'
                ? 'text-white'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            {activeTab === 'opensource' && (
              <motion.div
                layoutId="activeProjectTabPill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#1C1B1A] border border-ivory-200/12 shadow-sm"
              />
            )}
            <GitPullRequest
              className={`relative z-10 w-4 h-4 transition-colors ${
                activeTab === 'opensource' ? 'text-champagne-accent' : 'text-muted'
              }`}
              strokeWidth={1.75}
            />
            <span className="relative z-10">Open Source Contributions</span>
            {openSourceProjects.length > 0 && (
              <span
                className={`relative z-10 text-[11px] font-mono px-1.5 py-0.5 rounded-md transition-colors ${
                  activeTab === 'opensource'
                    ? 'bg-champagne-accent/15 text-champagne-accent'
                    : 'bg-ivory-200/5 text-muted-subtle'
                }`}
              >
                {openSourceProjects.length}
              </span>
            )}
          </button>
        </div>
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
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono tracking-wider transition-all duration-300 border ${
                  isActive
                    ? activeTab === 'personal'
                      ? 'border-teal-accent/60 bg-[#151F2C] text-teal-accent shadow-sm'
                      : 'border-champagne-accent/60 bg-[#1C1B1A] text-champagne-accent shadow-sm'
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
          Showing <span className="text-ivory-200 font-semibold">{filteredProjects.length}</span> {filteredProjects.length === 1 ? 'project' : 'projects'}
        </div>
      </div>

      {/* 3x2 Grid of Clean Vertical Project Cards (or Open Source Empty Showcase) */}
      <AnimatePresence mode="wait">
        {displayedProjects.length > 0 ? (
          <motion.div
            key={`${activeTab}-${selectedCategory}-page-${activePage}`}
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
                  src={project.frontImageUrl || project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Top Badge: Project Number */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-midnight-900/90 backdrop-blur-md border border-ivory-200/10 text-[10px] font-mono text-teal-accent uppercase tracking-wider">
                  #{project.number}
                </div>

                {/* Top Right: Category Tag */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-midnight-900/85 backdrop-blur-md border border-ivory-200/10 text-[10px] font-mono text-ivory-200/90 uppercase tracking-wider">
                  {getCategoryLabel(project.category)}
                </div>

                {/* Hover Quick Preview Action */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-midnight-950/50 backdrop-blur-[2px]">
                  <span className="px-4 py-2 rounded-full bg-ivory-200 text-midnight-950 font-display font-semibold text-xs tracking-wide uppercase flex items-center gap-1.5 shadow-lg">
                    <span>Explore Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Clean Vertical Card Body (Zero text truncation artifacts) */}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                {/* Title */}
                <h3
                  onClick={() => {
                    soundFx.playClick();
                    setActiveModalProject(project);
                  }}
                  className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-teal-accent transition-colors cursor-pointer mb-1 tracking-tight"
                >
                  {project.title}
                </h3>

                {/* Subtitle / Focus domain - complete clean text, zero ellipsis */}
                <div className="text-xs font-mono text-champagne-accent tracking-wide mb-2.5">
                  {project.subtitle}
                </div>

                {/* Clean 2-Line Value Statement without line-clamp truncation */}
                <p className="text-xs sm:text-[13px] text-muted font-sans leading-relaxed mb-4">
                  {project.shortDesc || project.description}
                </p>

                {/* Key Technology Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                  {(project.technologies ?? []).slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-midnight-700/60 border border-ivory-200/8 text-[11px] font-mono text-ivory-200/90"
                    >
                      {tech}
                    </span>
                  ))}
                  {(project.technologies?.length ?? 0) > 3 && (
                    <span className="px-2 py-1 rounded-md bg-midnight-700/30 border border-ivory-200/5 text-[10px] font-mono text-muted-subtle">
                      +{(project.technologies?.length ?? 0) - 3} more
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
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                        }}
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
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                        }}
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
                    className="text-xs font-mono text-teal-accent hover:text-white flex items-center gap-1 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-teal-accent/10"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          </motion.div>
        ) : (
          <motion.div
            key={`${activeTab}-${selectedCategory}-empty`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border border-ivory-200/10 bg-[#0E1520]/80 backdrop-blur-xl p-8 sm:p-12 text-center flex flex-col items-center justify-center shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl border border-champagne-accent/30 bg-champagne-accent/10 flex items-center justify-center mb-4 text-champagne-accent">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
              Open Source Contributions
            </h3>
            <p className="text-sm text-muted max-w-lg font-sans leading-relaxed mb-6">
              {selectedCategory === 'ALL'
                ? 'Pull requests, bug fixes, UI enhancements, and community repository contributions are being indexed here. Explore live contributions directly on GitHub.'
                : `No repositories listed under ${selectedCategory} yet. Switch to ALL or browse live contributions on GitHub.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {selectedCategory !== 'ALL' && (
                <button
                  onClick={() => handleCategorySelect('ALL')}
                  className="px-4 py-2.5 rounded-xl border border-ivory-200/15 bg-midnight-800/80 text-xs font-mono text-ivory-200 hover:border-champagne-accent/50 transition-colors"
                >
                  Show All Contributions
                </button>
              )}
              <a
                href="https://github.com/Chathuka-Pehesara"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-champagne-accent text-midnight-950 font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-105 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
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

      {/* Interactive Project Detail Modal (Reliable Smooth Scroll & Human UI Preview) */}
      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeModalProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                soundFx.playClick();
                setActiveModalProject(null);
              }}
              data-lenis-prevent="true"
              className="fixed inset-0 z-[100] overflow-y-auto bg-midnight-950/85 backdrop-blur-xl p-3 sm:p-5 md:p-6 flex justify-center items-center overscroll-contain"
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent="true"
                initial={{ scale: 0.96, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.96, opacity: 0, y: 15 }}
                transition={{ type: 'spring', damping: 26, stiffness: 280 }}
                className="relative w-full max-w-3xl max-h-[82vh] my-auto flex flex-col rounded-2xl sm:rounded-3xl border border-ivory-200/20 bg-gradient-to-b from-[#162130] via-[#121B27] to-[#0E1520] backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden"
              >
                {/* Top Modal Header Bar (Fixed at top of dialog) */}
                <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 sm:py-4 border-b border-ivory-200/12 bg-[#192536]/95 backdrop-blur-md shrink-0 z-20">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-md bg-teal-accent/15 border border-teal-accent/30 text-[11px] font-mono text-teal-accent uppercase tracking-wider font-semibold">
                      #{activeModalProject.number}
                    </span>
                    <span className="text-xs font-mono text-muted tracking-wide">
                      {activeModalProject.category}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setActiveModalProject(null);
                    }}
                    className="w-8 h-8 rounded-full border border-ivory-200/15 bg-midnight-700/80 text-ivory-200 flex items-center justify-center hover:bg-midnight-600 hover:text-white transition-colors"
                    aria-label="Close Modal"
                    title="Close (Esc)"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable Modal Body Container - min-h-0 is essential for flexbox overflow scrolling */}
                <div
                  data-lenis-prevent="true"
                  onWheel={(e) => e.stopPropagation()}
                  className="overflow-y-auto overscroll-contain flex-1 min-h-0 p-5 sm:p-7 space-y-6 custom-scrollbar"
                >
                  {/* Title & Subtitle */}
                  <div>
                    <h2 className="text-xl sm:text-3xl font-display font-bold text-white mb-1.5 tracking-tight">
                      {activeModalProject.title}
                    </h2>
                    <div className="text-xs sm:text-sm font-mono text-champagne-accent tracking-wide">
                      {activeModalProject.subtitle}
                    </div>
                  </div>

                  {/* Application UI Mockup Showcase (Clean, high-resolution human-designed UI) */}
                  <div className="relative w-full aspect-[16/9] max-h-[340px] rounded-2xl overflow-hidden border border-ivory-200/15 bg-midnight-900 shadow-xl group">
                    <Image
                      src={activeModalProject.detailImageUrl || activeModalProject.imageUrl}
                      alt={activeModalProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 768px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    {/* Subtle inner reflection */}
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                  </div>

                  {/* Full System Overview */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#1C283B]/70 border border-ivory-200/12 shadow-sm backdrop-blur-md">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-teal-accent mb-2.5 font-semibold">
                      System Architecture &amp; Overview
                    </h4>
                    <p className="text-xs sm:text-sm md:text-base text-ivory-200/90 font-sans leading-relaxed">
                      {activeModalProject.description}
                    </p>
                  </div>

                  {/* Key Highlights & Technical Capabilities */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#1C283B]/70 border border-ivory-200/12 shadow-sm backdrop-blur-md">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-champagne-accent mb-3 font-semibold">
                      Key Technical Highlights &amp; Capabilities
                    </h4>
                    <ul className="space-y-2.5">
                      {activeModalProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-ivory-200/90 font-sans">
                          <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Full Technologies Stack */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#1C283B]/70 border border-ivory-200/12 shadow-sm backdrop-blur-md">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-muted-subtle mb-3 font-semibold">
                      Full Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(activeModalProject.technologies ?? []).map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-lg bg-midnight-800/90 border border-teal-accent/30 text-xs font-mono text-teal-accent font-medium tracking-wide shadow-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Modal Action Bar (Fixed at bottom of dialog) */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 sm:py-4 border-t border-ivory-200/12 bg-[#192536]/95 backdrop-blur-md shrink-0 z-20">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeModalProject.githubUrl && (
                      <a
                        href={activeModalProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-105 active:scale-95 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>{activeModalProject.githubLabel || 'View Repository'}</span>
                      </a>
                    )}
                    {activeModalProject.secondaryGithubUrl && (
                      <a
                        href={activeModalProject.secondaryGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border border-teal-accent/40 bg-teal-accent/10 text-teal-accent font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:bg-teal-accent/20 active:scale-95 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>{activeModalProject.secondaryGithubLabel || 'Secondary Repository'}</span>
                      </a>
                    )}
                    {activeModalProject.youtubeUrl && (
                      <a
                        href={activeModalProject.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-champagne-accent text-midnight-950 font-display font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-105 active:scale-95 transition-all"
                      >
                        <Youtube className="w-4 h-4" />
                        <span>Watch On YouTube</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setActiveModalProject(null);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-ivory-200/15 text-xs font-mono text-muted hover:text-white hover:bg-midnight-800 transition-colors"
                  >
                    Close (Esc)
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

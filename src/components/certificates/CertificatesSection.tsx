'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA, Certificate } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import {
  BookOpen,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Terminal,
  ArrowUpRight,
  Compass,
  Bookmark,
  Award,
  Layers,
  Cpu,
  Users,
  ShieldCheck,
  FileCode,
  FileCheck2
} from 'lucide-react';

export const CertificatesSection: React.FC = () => {
  const { certificates } = PORTFOLIO_DATA;

  // Pagination for Front Table of Contents (5 records per log folio page)
  const ITEMS_PER_PAGE = 5;
  const [tocPage, setTocPage] = useState<number>(1);
  const totalTocPages = Math.ceil(certificates.length / ITEMS_PER_PAGE);

  // View state: 'index' (Front Table of Contents) or 0..8 (Certificate Page)
  const [activePageIndex, setActivePageIndex] = useState<number | 'index'>('index');

  // Keyboard navigation for realistic book page flipping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePageIndex === 'index') {
        if (e.key === 'ArrowRight' && tocPage < totalTocPages) {
          soundFx.playClick();
          setTocPage((prev) => prev + 1);
        } else if (e.key === 'ArrowLeft' && tocPage > 1) {
          soundFx.playClick();
          setTocPage((prev) => prev - 1);
        }
      } else {
        if (e.key === 'ArrowRight' && activePageIndex < certificates.length - 1) {
          soundFx.playClick();
          setActivePageIndex((prev) => (prev as number) + 1);
        } else if (e.key === 'ArrowLeft') {
          soundFx.playClick();
          if (activePageIndex === 0) {
            setTocPage(1);
            setActivePageIndex('index');
          } else {
            setActivePageIndex((prev) => (prev as number) - 1);
          }
        } else if (e.key === 'Escape') {
          soundFx.playClick();
          setTocPage(Math.floor((activePageIndex as number) / ITEMS_PER_PAGE) + 1);
          setActivePageIndex('index');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePageIndex, tocPage, totalTocPages, certificates.length]);

  // Brand visual accents per certificate - authentic human engineering & credential icons
  const getTheme = (cert: Certificate) => {
    switch (cert.id) {
      case 'cert-codejam-2026':
        return {
          accentText: 'text-amber-400',
          accentBg: 'bg-amber-400/10 text-amber-400 border border-amber-400/25',
          Icon: Award,
        };
      case 'cert-ibm-intro-se':
        return {
          accentText: 'text-blue-400',
          accentBg: 'bg-blue-400/10 text-blue-400 border border-blue-400/25',
          Icon: Layers,
        };
      case 'cert-google-ai':
        return {
          accentText: 'text-emerald-400',
          accentBg: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/25',
          Icon: BookOpen,
        };
      case 'cert-cisco-modern-ai':
        return {
          accentText: 'text-cyan-400',
          accentBg: 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/25',
          Icon: Cpu,
        };
      case 'cert-sliit-git-github-101':
        return {
          accentText: 'text-teal-400',
          accentBg: 'bg-teal-400/10 text-teal-400 border border-teal-400/25',
          Icon: GitBranch,
        };
      case 'cert-github-community':
        return {
          accentText: 'text-teal-accent',
          accentBg: 'bg-teal-accent/10 text-teal-accent border border-teal-accent/25',
          Icon: Users,
        };
      case 'cert-azure-ai':
        return {
          accentText: 'text-sky-400',
          accentBg: 'bg-sky-400/10 text-sky-400 border border-sky-400/25',
          Icon: ShieldCheck,
        };
      case 'cert-github-day':
        return {
          accentText: 'text-purple-400',
          accentBg: 'bg-purple-400/10 text-purple-400 border border-purple-400/25',
          Icon: Terminal,
        };
      case 'cert-azure-chatbot':
      default:
        return {
          accentText: 'text-amber-400',
          accentBg: 'bg-amber-400/10 text-amber-400 border border-amber-400/25',
          Icon: FileCode,
        };
    }
  };

  const currentCert =
    typeof activePageIndex === 'number' ? certificates[activePageIndex] : null;
  const currentTheme = currentCert ? getTheme(currentCert) : null;

  // Visible certificate items for current Table of Contents page
  const startIdx = (tocPage - 1) * ITEMS_PER_PAGE;
  const visibleCertificates = certificates.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <section
      id="certificates"
      className="relative min-h-screen py-24 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto z-10 select-none"
    >
      {/* 1. Header with Warm Human Editorial Typography */}
      <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-champagne-accent/20 bg-midnight-900/80 backdrop-blur-md text-champagne-accent text-xs font-mono tracking-wider uppercase mb-3 shadow-sm">
          <BookOpen className="w-3.5 h-3.5 text-champagne-accent" />
          <span>04 / Starship Flight Log</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-2.5">
          Credentials &amp; Certifications
        </h2>

        <p className="text-sm sm:text-base text-ivory-200/70 max-w-lg font-sans leading-relaxed">
          A spacecraft-inspired flight log documenting technical milestones, developer events, and professional achievements.
        </p>
      </div>

      {/* 2. Vintage Spaceship Logbook Folio Chassis */}
      <div className="relative rounded-2xl sm:rounded-3xl border border-champagne-accent/20 bg-gradient-to-b from-[#141C26] via-[#101720] to-[#0B1017] p-5 sm:p-8 md:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.7)] overflow-hidden">
        {/* Vintage Starship Brass Corner Brackets */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-champagne-accent/35 rounded-tl pointer-events-none" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-champagne-accent/35 rounded-tr pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-champagne-accent/35 rounded-bl pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-champagne-accent/35 rounded-br pointer-events-none" />

        {/* Vintage Spaceship Spine Binding Detail (Left margin perforation & brass rivets) */}
        <div className="hidden sm:flex absolute left-3 top-10 bottom-10 flex-col justify-between items-center pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full border border-champagne-accent/40 bg-midnight-950 shadow-inner" />
          <div className="w-2.5 h-2.5 rounded-full border border-champagne-accent/40 bg-midnight-950 shadow-inner" />
          <div className="w-2.5 h-2.5 rounded-full border border-champagne-accent/40 bg-midnight-950 shadow-inner" />
          <div className="w-2.5 h-2.5 rounded-full border border-champagne-accent/40 bg-midnight-950 shadow-inner" />
        </div>

        {/* Top Folio Status Bar */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-ivory-200/10 text-xs font-mono tracking-wider sm:pl-6">
          <div className="flex items-center gap-2 text-champagne-accent/90">
            <Compass className="w-3.5 h-3.5 text-champagne-accent" />
            <span className="uppercase text-[11px] font-semibold">
              Starship Flight Log | Vol. 2024–2026
            </span>
          </div>

          <div className="text-[11px] font-mono text-muted-subtle">
            {activePageIndex === 'index' ? (
              <span>Registry Index | {certificates.length} Records</span>
            ) : (
              <span className="text-teal-accent">
                Folio {String((activePageIndex as number) + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
              </span>
            )}
          </div>
        </div>

        {/* View Switcher: Table of Contents OR Certificate Page */}
        <AnimatePresence mode="wait">
          {activePageIndex === 'index' ? (
            /* =============================================================== */
            /* VIEW 1: VINTAGE LOGBOOK TABLE OF CONTENTS (CLEAN HUMAN BORDERS) */
            /* =============================================================== */
            <motion.div
              key="table-of-contents"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="sm:pl-6"
            >
              {/* Table of Contents Header */}
              <div className="flex items-end justify-between pb-4 mb-4 border-b border-ivory-200/10">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-champagne-accent mb-1 flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Table of Contents</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                    Index of Technical Achievements &amp; Programs
                  </h3>
                </div>

                <div className="text-xs font-mono text-muted-subtle hidden sm:flex items-center gap-2">
                  <span>
                    Records {startIdx + 1}–{Math.min(startIdx + ITEMS_PER_PAGE, certificates.length)} of {certificates.length}
                  </span>
                </div>
              </div>

              {/* Clean Humanized Table of Contents Rows (Straight rules, zero weird curved borders) */}
              <div className="border border-ivory-200/10 rounded-xl overflow-hidden bg-midnight-950/40">
                {visibleCertificates.map((cert, localIdx) => {
                  const globalIdx = startIdx + localIdx;
                  const pageNum = String(globalIdx + 1).padStart(2, '0');
                  const theme = getTheme(cert);
                  const IconComp = theme.Icon;

                  return (
                    <div
                      key={cert.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        soundFx.playClick();
                        setActivePageIndex(globalIdx);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          soundFx.playClick();
                          setActivePageIndex(globalIdx);
                        }
                      }}
                      onMouseEnter={() => soundFx.playHover()}
                      className="group relative px-3.5 sm:px-5 py-3.5 border-b border-ivory-200/8 last:border-b-0 hover:bg-ivory-200/[0.04] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-accent/50 focus-visible:bg-ivory-200/[0.04] transition-all duration-200 cursor-pointer flex items-center justify-between gap-2.5 sm:gap-4"
                    >
                      {/* Left Side: Number + Icon + Title Only */}
                      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1">
                        {/* Clean Monospace Page Number */}
                        <span className="font-mono text-[11px] sm:text-xs font-semibold text-champagne-accent shrink-0 w-6 sm:w-7">
                          [{pageNum}]
                        </span>

                        {/* Refined Human Design Icon (No AI candy box) */}
                        <IconComp
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-champagne-accent/80 group-hover:text-teal-accent transition-colors shrink-0"
                          strokeWidth={1.75}
                        />

                        {/* Title Only - truncated safely on small viewports */}
                        <h4 className="text-xs sm:text-sm md:text-base font-display font-medium text-white group-hover:text-teal-accent transition-colors truncate">
                          {cert.title}
                        </h4>
                      </div>

                      {/* Right Side: Year | Page No > */}
                      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 text-[11px] sm:text-xs font-mono text-muted-subtle group-hover:text-teal-accent transition-colors pl-1.5 sm:pl-3">
                        <span className="text-champagne-accent font-medium shrink-0">
                          {cert.year}
                        </span>
                        <span className="text-ivory-200/25 font-light">|</span>
                        <span className="shrink-0">p. {pageNum}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Folio Bottom Annotation & Pagination Controls */}
              <div className="pt-4 mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-muted-subtle border-t border-ivory-200/8">
                <span>SLIIT Faculty of Computing | Student Ledger</span>

                {/* Pagination Controls */}
                {totalTocPages > 1 && (
                  <div className="flex items-center gap-1.5 self-end sm:self-auto">
                    <span className="text-[11px] text-muted-subtle mr-2 hidden sm:inline">
                      Page {tocPage} of {totalTocPages}
                    </span>

                    <button
                      disabled={tocPage <= 1}
                      onClick={() => {
                        soundFx.playClick();
                        setTocPage((prev) => Math.max(prev - 1, 1));
                      }}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        tocPage <= 1
                          ? 'border-ivory-200/5 bg-midnight-950/40 text-muted-subtle/30 cursor-not-allowed'
                          : 'border-ivory-200/10 bg-midnight-900/80 hover:bg-midnight-800 text-ivory-200 hover:text-white'
                      }`}
                      title="Previous Page (←)"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>

                    {Array.from({ length: totalTocPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          soundFx.playClick();
                          setTocPage(p);
                        }}
                        className={`w-7 h-7 rounded-lg border text-xs font-mono transition-colors flex items-center justify-center ${
                          tocPage === p
                            ? 'bg-champagne-accent/15 border-champagne-accent/40 text-champagne-accent font-semibold shadow-sm'
                            : 'border-ivory-200/10 bg-midnight-900/60 hover:bg-midnight-800 text-ivory-200/70 hover:text-white'
                        }`}
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      disabled={tocPage >= totalTocPages}
                      onClick={() => {
                        soundFx.playClick();
                        setTocPage((prev) => Math.min(prev + 1, totalTocPages));
                      }}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        tocPage >= totalTocPages
                          ? 'border-ivory-200/5 bg-midnight-950/40 text-muted-subtle/30 cursor-not-allowed'
                          : 'border-ivory-200/10 bg-midnight-900/80 hover:bg-midnight-800 text-ivory-200 hover:text-white'
                      }`}
                      title="Next Page (→)"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* =============================================================== */
            /* VIEW 2: VINTAGE SPACESHIP LOGBOOK PAGE — DETAILED CERTIFICATE   */
            /* =============================================================== */
            currentCert && (
              <motion.div
                key={`page-${activePageIndex}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="sm:pl-6"
              >
                {/* Navigation Bar */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-ivory-200/10">
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      setTocPage(Math.floor((activePageIndex as number) / ITEMS_PER_PAGE) + 1);
                      setActivePageIndex('index');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight-900/80 hover:bg-midnight-800 border border-ivory-200/10 text-xs font-mono text-ivory-200 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-teal-accent" />
                    <span>Table of Contents</span>
                  </button>

                  {/* Page Flip Buttons */}
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <button
                      onClick={() => {
                        soundFx.playClick();
                        if ((activePageIndex as number) > 0) {
                          setActivePageIndex((prev) => (prev as number) - 1);
                        } else {
                          setTocPage(1);
                          setActivePageIndex('index');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-midnight-900/80 hover:bg-midnight-800 border border-ivory-200/10 text-ivory-200 hover:text-white transition-colors"
                      title="Previous Page (←)"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <span className="text-muted px-2">
                      {(activePageIndex as number) + 1} / {certificates.length}
                    </span>

                    <button
                      disabled={(activePageIndex as number) >= certificates.length - 1}
                      onClick={() => {
                        soundFx.playClick();
                        if ((activePageIndex as number) < certificates.length - 1) {
                          setActivePageIndex((prev) => (prev as number) + 1);
                        }
                      }}
                      className={`p-1.5 rounded-lg border transition-colors ${(activePageIndex as number) >= certificates.length - 1
                        ? 'border-ivory-200/5 bg-midnight-950/40 text-muted-subtle cursor-not-allowed'
                        : 'border-ivory-200/10 bg-midnight-900/80 hover:bg-midnight-800 text-ivory-200 hover:text-white'
                        }`}
                      title="Next Page (→)"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* The Certificate Page Body */}
                <div className="rounded-2xl border border-ivory-200/10 bg-midnight-950/50 p-6 sm:p-8 space-y-6">
                  {/* Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-ivory-200/8 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-white/90 font-medium">
                        {currentCert.issuer}
                      </span>
                      {currentCert.track && (
                        <>
                          <span className="text-ivory-200/25 font-light">|</span>
                          <span className={currentTheme?.accentText}>
                            {currentCert.track}
                          </span>
                        </>
                      )}
                    </div>

                    <span className="text-champagne-accent">
                      Issued: {currentCert.year}
                    </span>
                  </div>

                  {/* Title & Designation */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-1">
                      {currentCert.title}
                    </h3>
                    <p className="text-xs font-mono text-muted-subtle">
                      Official Technical Credential | Folio {String((activePageIndex as number) + 1).padStart(2, '0')}
                    </p>
                  </div>

                  {/* Genuine Human Description */}
                  {currentCert.summary && (
                    <div className="p-4 sm:p-5 rounded-xl bg-midnight-900/70 border border-ivory-200/8">
                      <div className="text-[11px] font-mono text-champagne-accent mb-1.5 uppercase tracking-wider font-semibold">
                        Program Summary
                      </div>
                      <p className="text-xs sm:text-sm text-ivory-200/90 font-sans leading-relaxed">
                        {currentCert.summary}
                      </p>
                    </div>
                  )}

                  {/* Skills Learned */}
                  <div>
                    <div className="text-[11px] font-mono text-muted mb-2 uppercase tracking-wider">
                      Key Competencies &amp; Focus Areas
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentCert.skillsGained.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-midnight-900/80 border border-ivory-200/8 text-xs font-mono text-ivory-200/90"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="pt-5 border-t border-ivory-200/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs font-mono text-muted-subtle">
                      Awarded to: <span className="text-white font-medium">Chathuka Pehesara</span>
                    </div>

                    {currentCert.credentialUrl && currentCert.credentialUrl.trim() !== '' ? (
                      <a
                        href={currentCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFx.playClick()}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold text-xs tracking-wider uppercase shadow-md hover:brightness-105 active:scale-[0.99] transition-all"
                      >
                        <span>View Original Certificate</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-midnight-900 border border-ivory-200/10 text-xs font-mono text-ivory-200/80">
                        <FileCheck2 className="w-4 h-4 text-teal-accent" />
                        <span>Official Credential On File</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

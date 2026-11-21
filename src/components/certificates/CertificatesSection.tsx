'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA, Certificate } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import {
  Award,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  BadgeCheck,
  LayoutGrid,
  List,
  Fingerprint,
  Copy,
  Check,
  X,
  Cloud,
  GitFork,
  Terminal,
  Bot,
  Calendar,
  Sparkles,
  FileText
} from 'lucide-react';

type DisplayMode = 'cards' | 'ledger';
type FilterCategory = 'all' | 'microsoft' | 'github';

export const CertificatesSection: React.FC = () => {
  const { certificates } = PORTFOLIO_DATA;
  const [displayMode, setDisplayMode] = useState<DisplayMode>('cards');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspectCert, setInspectCert] = useState<Certificate | null>(null);

  // Filter logic
  const filteredCertificates = certificates.filter((cert) => {
    if (activeFilter === 'all') return true;
    return cert.issuerDomain === activeFilter;
  });

  // Handle Copy ID
  const handleCopyId = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundFx.playClick();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  // Lock background scroll when modal is open
  useEffect(() => {
    if (inspectCert) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [inspectCert]);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && inspectCert) {
        setInspectCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectCert]);

  // Distinct styling configuration per certificate
  const getCardStyle = (cert: Certificate) => {
    switch (cert.id) {
      case 'cert-github-community':
        return {
          glow: 'from-teal-500/15 via-emerald-500/5 to-transparent',
          border: 'border-teal-accent/25 hover:border-teal-accent/60',
          accentColor: 'text-teal-accent',
          accentBg: 'bg-teal-accent/10 border-teal-accent/25',
          foilBar: 'from-teal-400 via-emerald-300 to-teal-500',
          sealText: 'SLIIT SESC · VERIFIED ISSUER',
          Icon: GitFork,
          halo: 'rgba(78, 205, 196, 0.12)',
        };
      case 'cert-azure-ai':
        return {
          glow: 'from-sky-500/15 via-blue-500/5 to-transparent',
          border: 'border-sky-400/25 hover:border-sky-400/60',
          accentColor: 'text-sky-400',
          accentBg: 'bg-sky-400/10 border-sky-400/25',
          foilBar: 'from-sky-400 via-cyan-300 to-blue-500',
          sealText: 'AZURE AI FOUNDRY · ACCREDITED',
          Icon: Cloud,
          halo: 'rgba(56, 189, 248, 0.12)',
        };
      case 'cert-github-day':
        return {
          glow: 'from-purple-500/15 via-violet-500/5 to-transparent',
          border: 'border-purple-400/25 hover:border-purple-400/60',
          accentColor: 'text-purple-400',
          accentBg: 'bg-purple-400/10 border-purple-400/25',
          foilBar: 'from-purple-400 via-fuchsia-300 to-indigo-500',
          sealText: 'GITHUB DEV DAY · DEPLOYED TRACK',
          Icon: Terminal,
          halo: 'rgba(192, 132, 252, 0.12)',
        };
      case 'cert-azure-chatbot':
      default:
        return {
          glow: 'from-amber-500/15 via-yellow-500/5 to-transparent',
          border: 'border-amber-400/25 hover:border-amber-400/60',
          accentColor: 'text-amber-400',
          accentBg: 'bg-amber-400/10 border-amber-400/25',
          foilBar: 'from-amber-400 via-yellow-200 to-champagne-accent',
          sealText: 'RAG ARCHITECTURE · CERTIFIED',
          Icon: Bot,
          halo: 'rgba(251, 191, 36, 0.12)',
        };
    }
  };

  return (
    <section
      id="certificates"
      className="relative min-h-screen py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto z-10 select-none"
    >
      {/* 1. Header with Verified Credentials Status Badge */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-800/80 backdrop-blur-md text-teal-accent text-xs font-mono tracking-wider uppercase mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5 text-teal-accent" />
            <span>04 / Verified Credentials</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-3">
            Honors &amp; Certifications
          </h2>

          <p className="text-sm sm:text-base text-muted font-sans leading-relaxed">
            Industry technical accreditations from GitHub, Microsoft Azure Community, and SLIIT Software Engineering Community, verifying specialized competencies in Cloud AI systems, RAG architecture, and collaborative engineering.
          </p>
        </div>

        {/* Real-time Credential Trust Metrics */}
        <div className="flex items-center gap-3 sm:gap-4 p-2 sm:p-2.5 rounded-2xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-md self-start lg:self-auto shadow-md">
          <div className="px-3 py-2 rounded-xl bg-midnight-900/80 border border-ivory-200/5 text-center">
            <div className="text-lg sm:text-xl font-display font-bold text-white">4</div>
            <div className="text-[10px] font-mono text-muted tracking-wider uppercase">Accredited</div>
          </div>
          <div className="px-3 py-2 rounded-xl bg-midnight-900/80 border border-ivory-200/5 text-center">
            <div className="text-lg sm:text-xl font-display font-bold text-teal-accent">100%</div>
            <div className="text-[10px] font-mono text-muted tracking-wider uppercase">Verified</div>
          </div>
          <div className="px-3 py-2 rounded-xl bg-midnight-900/80 border border-ivory-200/5 text-center">
            <div className="text-lg sm:text-xl font-display font-bold text-champagne-accent">2024–25</div>
            <div className="text-[10px] font-mono text-muted tracking-wider uppercase">Timeline</div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Controls Bar: Issuer Filter + Display Options Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-9 pb-5 border-b border-ivory-200/10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveFilter('all');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
              activeFilter === 'all'
                ? 'border-teal-accent bg-teal-accent/15 text-teal-accent shadow-sm'
                : 'border-ivory-200/10 bg-midnight-800/40 text-muted hover:text-white hover:border-ivory-200/25'
            }`}
          >
            All Credentials ({certificates.length})
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveFilter('microsoft');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
              activeFilter === 'microsoft'
                ? 'border-sky-400 bg-sky-400/15 text-sky-400 shadow-sm'
                : 'border-ivory-200/10 bg-midnight-800/40 text-muted hover:text-white hover:border-ivory-200/25'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Microsoft Azure (2)</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveFilter('github');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
              activeFilter === 'github'
                ? 'border-purple-400 bg-purple-400/15 text-purple-400 shadow-sm'
                : 'border-ivory-200/10 bg-midnight-800/40 text-muted hover:text-white hover:border-ivory-200/25'
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>GitHub &amp; Open Source (2)</span>
          </button>
        </div>

        {/* Display Mode Switcher (Cards vs Ledger) */}
        <div className="flex items-center p-1 rounded-xl border border-ivory-200/12 bg-midnight-900/80 backdrop-blur-md">
          <button
            onClick={() => {
              soundFx.playClick();
              setDisplayMode('cards');
            }}
            title="Credential Showcase Cards"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
              displayMode === 'cards'
                ? 'bg-midnight-700/90 text-white shadow-sm border border-ivory-200/15'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-teal-accent" />
            <span className="hidden sm:inline">Showcase Cards</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setDisplayMode('ledger');
            }}
            title="Cryptographic Credential Ledger"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
              displayMode === 'ledger'
                ? 'bg-midnight-700/90 text-white shadow-sm border border-ivory-200/15'
                : 'text-muted hover:text-ivory-200'
            }`}
          >
            <List className="w-3.5 h-3.5 text-champagne-accent" />
            <span className="hidden sm:inline">Registry Ledger</span>
          </button>
        </div>
      </div>

      {/* 3. Main Content: Showcase Cards or Registry Ledger View */}
      <AnimatePresence mode="wait">
        {displayMode === 'cards' ? (
          /* DISPLAY OPTION A: Expressive Unique Showcase Cards */
          <motion.div
            key="showcase-cards"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8"
          >
            {filteredCertificates.map((cert, idx) => {
              const style = getCardStyle(cert);
              const IssuerIcon = style.Icon;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  onMouseEnter={() => soundFx.playHover()}
                  onClick={() => {
                    soundFx.playClick();
                    setInspectCert(cert);
                  }}
                  className={`group relative rounded-3xl border ${style.border} bg-midnight-850/80 backdrop-blur-2xl p-6 sm:p-7.5 transition-all duration-500 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl cursor-pointer overflow-hidden flex flex-col justify-between`}
                >
                  {/* Subtle Ambient Radial Glow */}
                  <div
                    className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${style.glow} blur-3xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-700`}
                  />

                  {/* Top Iridescent Security Shimmer Foil Bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${style.foilBar} opacity-80 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Watermark Authority Monogram in Background */}
                  <div className="absolute right-4 bottom-4 text-white/[0.03] group-hover:text-white/[0.05] transition-colors pointer-events-none select-none">
                    <IssuerIcon className="w-36 h-36 -rotate-12" />
                  </div>

                  {/* Upper Content */}
                  <div className="relative z-10">
                    {/* Header Row: Issuer Crest + Verified Authority Seal */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl ${style.accentBg} flex items-center justify-center group-hover:scale-105 transition-transform shadow-inner`}>
                          <IssuerIcon className={`w-5 h-5 ${style.accentColor}`} />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-medium text-white block">
                            {cert.issuer}
                          </span>
                          <span className="text-[11px] font-mono text-muted flex items-center gap-1.5 mt-0.5">
                            <Calendar className="w-3 h-3 text-muted-subtle" />
                            <span>Year: {cert.year}</span>
                            {cert.track && (
                              <>
                                <span className="text-muted-subtle">·</span>
                                <span className={style.accentColor}>{cert.track}</span>
                              </>
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Official Verified Security Badge */}
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-midnight-900/90 border border-ivory-200/10 text-[10px] font-mono text-emerald-400 shrink-0 shadow-sm">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="font-semibold tracking-wider">VERIFIED</span>
                      </div>
                    </div>

                    {/* Certificate Title */}
                    <h3 className={`text-xl sm:text-2xl font-display font-bold text-white mb-2.5 tracking-tight group-hover:${style.accentColor} transition-colors`}>
                      {cert.title}
                    </h3>

                    {/* Context Summary */}
                    {cert.summary && (
                      <p className="text-xs sm:text-[13px] text-ivory-200/80 font-sans leading-relaxed mb-5">
                        {cert.summary}
                      </p>
                    )}

                    {/* Verified Competencies / Skills Gained */}
                    <div className="mb-6">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-muted-subtle mb-2">
                        Demonstrated Competencies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skillsGained.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-midnight-900/75 border border-ivory-200/8 text-xs font-mono text-ivory-200/90 flex items-center gap-1.5 group-hover:border-ivory-200/15 transition-colors"
                          >
                            <CheckCircle2 className={`w-3 h-3 ${style.accentColor}`} />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Lower Row: Serial Registry Number + Action Actions */}
                  <div className="relative z-10 pt-4 border-t border-ivory-200/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* 1-Click Copy Serial Number */}
                    <button
                      onClick={(e) => handleCopyId(cert.serialNumber || cert.id, e)}
                      title="Click to copy credential verification ID"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted hover:text-white transition-colors group/copy self-start"
                    >
                      <Fingerprint className="w-3.5 h-3.5 text-muted-subtle group-hover/copy:text-teal-accent transition-colors" />
                      <span className="tracking-wide">
                        {cert.serialNumber || cert.id.toUpperCase()}
                      </span>
                      {copiedId === (cert.serialNumber || cert.id) ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3 text-muted-subtle opacity-0 group-hover/copy:opacity-100 transition-opacity" />
                      )}
                    </button>

                    {/* Direct External Link to Official PDF/Drive Document */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                          setInspectCert(cert);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-midnight-900/80 hover:bg-midnight-800 border border-ivory-200/10 text-xs font-mono text-ivory-200 hover:text-white transition-all duration-200"
                      >
                        Inspect
                      </button>

                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                        }}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg ${style.accentBg} hover:brightness-110 text-xs font-mono font-medium ${style.accentColor} transition-all duration-300 shadow-sm`}
                      >
                        <span>View Document</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* DISPLAY OPTION B: Cryptographic Credential Registry Ledger */
          <motion.div
            key="registry-ledger"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border border-ivory-200/12 bg-midnight-850/80 backdrop-blur-2xl overflow-hidden shadow-2xl"
          >
            {/* Ledger Header */}
            <div className="px-6 py-4 border-b border-ivory-200/10 bg-midnight-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-muted tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4 text-teal-accent" />
                <span>Verified Public Registry Ledger</span>
              </div>
              <span className="text-[11px] font-mono text-muted-subtle">
                Showing {filteredCertificates.length} records
              </span>
            </div>

            {/* Table-like Row Architecture */}
            <div className="divide-y divide-ivory-200/8">
              {filteredCertificates.map((cert) => {
                const style = getCardStyle(cert);
                const IssuerIcon = style.Icon;

                return (
                  <div
                    key={cert.id}
                    onClick={() => {
                      soundFx.playClick();
                      setInspectCert(cert);
                    }}
                    onMouseEnter={() => soundFx.playHover()}
                    className="p-5 sm:p-6 transition-all duration-200 hover:bg-midnight-750/50 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-5 group"
                  >
                    {/* Left Details */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-10 h-10 rounded-xl ${style.accentBg} flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform`}>
                        <IssuerIcon className={`w-5 h-5 ${style.accentColor}`} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-mono font-semibold text-white">
                            {cert.issuer}
                          </span>
                          <span className="text-muted-subtle">·</span>
                          <span className="text-xs font-mono text-muted-subtle">
                            {cert.year}
                          </span>
                          {cert.track && (
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${style.accentBg} ${style.accentColor}`}>
                              {cert.track}
                            </span>
                          )}
                        </div>

                        <h4 className={`text-base sm:text-lg font-display font-bold text-white group-hover:${style.accentColor} transition-colors tracking-tight mb-2`}>
                          {cert.title}
                        </h4>

                        <div className="flex flex-wrap gap-1.5">
                          {cert.skillsGained.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded bg-midnight-900/60 border border-ivory-200/5 text-[11px] font-mono text-muted"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Serial ID & Action Button */}
                    <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-ivory-200/5">
                      <button
                        onClick={(e) => handleCopyId(cert.serialNumber || cert.id, e)}
                        title="Click to copy ID"
                        className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-white"
                      >
                        <Fingerprint className="w-3.5 h-3.5 text-teal-accent" />
                        <span className="text-[11px]">
                          {cert.serialNumber || cert.id.toUpperCase()}
                        </span>
                        {copiedId === (cert.serialNumber || cert.id) && (
                          <Check className="w-3 h-3 text-emerald-400" />
                        )}
                      </button>

                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${style.accentBg} ${style.accentColor} hover:brightness-110 text-xs font-mono transition-all`}
                      >
                        <span>View Document</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Interactive Digital Certificate Inspection Modal */}
      <AnimatePresence>
        {inspectCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              soundFx.playClick();
              setInspectCert(null);
            }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-50 overflow-y-auto bg-midnight-950/85 backdrop-blur-xl p-4 sm:p-6 md:p-8 flex justify-center items-center overscroll-contain"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative w-full max-w-2xl rounded-3xl border border-ivory-200/20 bg-gradient-to-b from-[#182436] via-[#121B28] to-[#0D141F] shadow-[0_25px_70px_rgba(0,0,0,0.8)] overflow-hidden p-7 sm:p-9"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => {
                  soundFx.playClick();
                  setInspectCert(null);
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-ivory-200/15 bg-midnight-800/80 text-ivory-200 flex items-center justify-center hover:bg-midnight-700 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Certificate Authority Header */}
              <div className="flex items-center gap-3.5 pb-6 mb-6 border-b border-ivory-200/10">
                <div className="w-12 h-12 rounded-2xl bg-teal-accent/15 border border-teal-accent/30 flex items-center justify-center text-teal-accent">
                  <ShieldCheck className="w-6 h-6 text-teal-accent" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-teal-accent">
                    Verified Digital Credential
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-semibold text-white">
                    {inspectCert.issuer}
                  </h3>
                </div>
              </div>

              {/* Certificate Official Body */}
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-mono text-muted tracking-wider uppercase mb-1">
                    Credential Subject
                  </div>
                  <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                    Chathuka Pehesara
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-midnight-900/80 border border-ivory-200/8">
                  <div className="text-xs font-mono text-champagne-accent tracking-wide mb-1">
                    Certificate of Participation &amp; Completion
                  </div>
                  <div className="text-lg sm:text-xl font-display font-semibold text-white mb-2">
                    {inspectCert.title}
                  </div>
                  {inspectCert.summary && (
                    <p className="text-xs sm:text-sm text-ivory-200/85 font-sans leading-relaxed">
                      {inspectCert.summary}
                    </p>
                  )}
                </div>

                {/* Verified Technical Highlights */}
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2.5">
                    Verified Competencies
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {inspectCert.skillsGained.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-midnight-900/60 border border-ivory-200/8 text-xs font-mono text-ivory-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Metadata Grid */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-ivory-200/10 text-xs font-mono">
                  <div>
                    <span className="text-muted-subtle block mb-0.5">Issuance Year</span>
                    <span className="text-white font-semibold">{inspectCert.year}</span>
                  </div>
                  <div>
                    <span className="text-muted-subtle block mb-0.5">Registry Serial</span>
                    <span className="text-teal-accent font-semibold truncate block">
                      {inspectCert.serialNumber || inspectCert.id.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                  <button
                    onClick={() => handleCopyId(inspectCert.serialNumber || inspectCert.id)}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-midnight-800 hover:bg-midnight-700 border border-ivory-200/10 text-xs font-mono text-ivory-200 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {copiedId === (inspectCert.serialNumber || inspectCert.id)
                        ? 'ID Copied to Clipboard!'
                        : 'Copy Verification ID'}
                    </span>
                  </button>

                  <a
                    href={inspectCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playClick()}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold text-xs tracking-wider uppercase hover:brightness-105 transition-all shadow-md"
                  >
                    <span>View Official Document</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

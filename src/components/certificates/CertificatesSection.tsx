'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { Award, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const CertificatesSection: React.FC = () => {
  const { certificates } = PORTFOLIO_DATA;

  return (
    <section
      id="certificates"
      className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Award className="w-3.5 h-3.5 text-teal-accent" />
          <span>04 / Credentials</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Honors &amp; Certifications
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          Industry accreditations from GitHub, Microsoft Azure Community, and SLIIT Software Engineering Student Community.
        </p>
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {certificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            onMouseEnter={() => soundFx.playHover()}
            className="relative rounded-2xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl p-7 hover:border-teal-accent/40 transition-all duration-400 hover:-translate-y-1 flex flex-col justify-between group shadow-lg"
          >
            {/* Top Bar */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl border border-ivory-200/10 bg-midnight-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-5 h-5 text-teal-accent" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-teal-accent block">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-muted-subtle">Year: {cert.year}</span>
                  </div>
                </div>

                <div className="px-2.5 py-0.5 rounded-full bg-teal-accent/10 border border-teal-accent/25 text-teal-accent text-[10px] font-mono tracking-wider uppercase">
                  Verified
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-display font-bold text-ivory-200 mb-3.5 group-hover:text-teal-accent transition-colors">
                {cert.title}
              </h3>

              {/* Skills Gained Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {cert.skillsGained.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-md bg-midnight-700/60 border border-ivory-200/8 text-xs font-mono text-muted flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3 h-3 text-teal-accent" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-5 border-t border-ivory-200/8 flex items-center justify-between">
              <span className="text-[11px] font-mono text-muted-subtle">
                ID: {cert.id.toUpperCase()}
              </span>

              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-midnight-700/60 hover:bg-midnight-700 border border-ivory-200/10 hover:border-teal-accent/40 text-xs font-mono text-ivory-200 hover:text-teal-accent transition-all duration-300"
              >
                <span>View Document</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

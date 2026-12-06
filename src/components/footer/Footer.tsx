'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Youtube, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';

interface FooterProps {
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  const currentYear = new Date().getFullYear();
  const { contact } = PORTFOLIO_DATA;

  const socialLinks = [
    { label: 'GitHub', href: contact.github, icon: Github },
    { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
    { label: 'YouTube', href: contact.youtube, icon: Youtube },
    { label: 'Email', href: `mailto:${contact.email}`, icon: Mail },
  ];

  return (
    <footer className="relative border-t border-ivory-200/10 bg-[#070B11] pt-12 pb-8 px-4 md:px-8 z-10 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8">
          {/* Left: Studio Identity & Location */}
          <div className="flex flex-col items-start">
            <div className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
              Chathuka Pehesara
            </div>
            <p className="text-xs sm:text-sm font-mono text-muted mt-1.5">
              Agentic AI &amp; AI/ML Engineer <span className="text-ivory-200/25 mx-1">|</span> Full-Stack Developer
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-subtle mt-2.5">
              <MapPin className="w-3.5 h-3.5 text-teal-accent" />
              <span>Galle, Sri Lanka</span>
            </div>
          </div>

          {/* Right: Social Coordinates & Back-to-Top Control */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                  onClick={() => soundFx.playClick()}
                  onMouseEnter={() => soundFx.playHover()}
                  aria-label={item.label}
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl border border-ivory-200/10 bg-[#0E1520] hover:bg-[#151F2C] hover:border-ivory-200/25 text-xs font-mono text-muted hover:text-white transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5 text-muted group-hover:text-teal-accent transition-colors" />
                  <span className="hidden sm:inline">{item.label}</span>
                </a>
              );
            })}

            <button
              onClick={() => {
                soundFx.playClick();
                onScrollToTop();
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="group flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border border-ivory-200/12 bg-[#151F2C] hover:border-teal-accent/50 hover:bg-[#192636] text-xs font-mono text-ivory-200 hover:text-white transition-all duration-300 shadow-sm"
            >
              <span>Back to Top</span>
              <span className="w-6 h-6 rounded-full bg-[#070B11] border border-ivory-200/10 group-hover:border-teal-accent/40 flex items-center justify-center transition-colors">
                <ArrowUp className="w-3 h-3 text-teal-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-6 border-t border-ivory-200/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-muted-subtle">
          <span>&copy; {currentYear} Chathuka Pehesara. All rights reserved.</span>
          <span className="text-muted-subtle/80">
            Engineered with Next.js &amp; TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
};

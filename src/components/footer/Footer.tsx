'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { soundFx } from '@/lib/soundFx';

interface FooterProps {
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-ivory-200/10 bg-midnight-950 py-12 px-4 md:px-8 z-10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="font-display font-semibold text-base text-ivory-200 tracking-normal">
            <span>Chathuka Pehesara</span>
          </div>
          <p className="text-xs font-mono text-muted mt-1">
            Beyond the Digital Frontier / AI Systems &amp; Cinema Storytelling
          </p>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            onScrollToTop();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-ivory-200/10 bg-midnight-800/80 hover:bg-midnight-700 hover:border-teal-accent/40 text-xs font-mono text-ivory-200 transition-all duration-300 group"
        >
          <span>Ascend to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-teal-accent transition-transform group-hover:-translate-y-0.5" />
        </button>

        <div className="text-xs font-mono text-muted-subtle text-center md:text-right">
          &copy; {currentYear} Chathuka Pehesara. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

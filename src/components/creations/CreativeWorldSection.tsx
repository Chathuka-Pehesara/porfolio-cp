'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import { Play, Youtube, Film, Clapperboard } from 'lucide-react';

export const CreativeWorldSection: React.FC = () => {
  const { creative } = PORTFOLIO_DATA;
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStartPlay = () => {
    soundFx.playWarp();
    setIsPlaying(true);
  };

  return (
    <section
      id="creations"
      className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Studio Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-champagne-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Clapperboard className="w-3.5 h-3.5 text-champagne-accent" />
          <span>04 / Digital Film Studio</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          EmberCrown Cinematic Realm
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          A dedicated creative film dimension exploring generative video narratives, VFX worldbuilding, and cinematic storytelling.
        </p>
      </div>

      {/* Main Widescreen Cinema Stage (2.39:1 Anamorphic Format) */}
      <div className="relative rounded-3xl border border-ivory-200/12 bg-midnight-800/70 backdrop-blur-2xl overflow-hidden shadow-2xl mb-12">
        {/* Studio Lighting Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-ivory-200/8 bg-midnight-900/90 text-xs font-mono">
          <div className="text-champagne-accent">
            <span className="tracking-wide">Production Stage / EmberCrown Studios</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-muted-subtle text-[11px]">
            <span>Aspect: 2.39:1 Widescreen</span>
            <span>4K Master</span>
          </div>
        </div>

        {/* Video Screen Container */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-midnight-950 overflow-hidden flex items-center justify-center">
          {isPlaying ? (
            <iframe
              src={`${creative.playlistUrl}&autoplay=1`}
              title="The Crown of Two Kingdoms Series"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <>
              {/* Cinematic Thumbnail */}
              <Image
                src={creative.bannerUrl}
                alt={creative.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-center filter brightness-[0.85] hover:brightness-95 transition-all duration-700"
              />

              {/* Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/30 to-midnight-950/60" />

              {/* Center Play Button & Title */}
              <div className="relative z-10 flex flex-col items-center text-center p-6 max-w-xl">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleStartPlay}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-champagne-accent text-midnight-950 flex items-center justify-center shadow-[0_0_30px_rgba(198,168,120,0.4)] hover:shadow-[0_0_45px_rgba(198,168,120,0.6)] transition-all duration-300 group mb-5"
                >
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 text-midnight-950 fill-midnight-950" />
                </motion.button>

                <div className="text-[11px] font-mono uppercase tracking-widest text-champagne-accent mb-2">
                  Official YouTube Series
                </div>
                <h3 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-ivory-200 tracking-normal mb-3">
                  {creative.title}
                </h3>
                <p className="text-sm text-muted font-sans leading-relaxed">
                  {creative.summary}
                </p>
              </div>

              {/* Bottom Cinema Controls Bar */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-muted-subtle">
                <div className="flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-champagne-accent" />
                  <span>Original Cinematic Saga</span>
                </div>
                <span className="text-champagne-accent">Click to stream playlist</span>
              </div>
            </>
          )}
        </div>

        {/* Studio Footer Information */}
        <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-midnight-900/95">
          <div>
            <div className="text-xs font-mono text-muted-subtle uppercase tracking-wider mb-1">
              Creative Direction / VFX Motion / Neural Audio
            </div>
            <div className="text-sm text-muted font-sans">
              Directed and produced by Chathuka Pehesara at EmberCrown Studios.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={creative.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-midnight-800 hover:bg-midnight-700 border border-ivory-200/10 hover:border-champagne-accent/40 text-ivory-200 font-display font-medium text-xs tracking-wide transition-all"
            >
              <Youtube className="w-4 h-4 text-champagne-accent" />
              <span>Visit EmberCrown on YouTube</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

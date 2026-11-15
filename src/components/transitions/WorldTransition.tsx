'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WorldTransitionProps {
  type?: string;
  label?: string;
  sublabel?: string;
}

export const WorldTransition: React.FC<WorldTransitionProps> = ({
  label = 'SECTOR CROSSING',
  sublabel = 'TRANSITION',
}) => {
  return (
    <div className="relative w-full py-16 sm:py-20 overflow-hidden pointer-events-none select-none flex items-center justify-center">
      <div className="w-full max-w-5xl mx-auto px-4 flex items-center justify-between gap-4 sm:gap-6">
        {/* Left Divider Line with Inward-Outward Gradient Expansion */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="origin-right h-[1px] flex-1 bg-gradient-to-r from-transparent via-teal-accent/35 to-ivory-200/10"
        />

        {/* Center Unified Metadata Tag */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="px-4 py-1.5 rounded-full border border-ivory-200/10 bg-midnight-900/85 backdrop-blur-md shadow-sm flex items-center justify-center"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-subtle">
            {label} / {sublabel}
          </span>
        </motion.div>

        {/* Right Divider Line with Inward-Outward Gradient Expansion */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left h-[1px] flex-1 bg-gradient-to-l from-transparent via-champagne-accent/35 to-ivory-200/10"
        />
      </div>
    </div>
  );
};

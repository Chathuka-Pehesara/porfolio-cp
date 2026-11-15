'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'button' | 'card' | 'input'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, [role="button"], input, textarea, .interactive-hover');
      if (interactive) {
        setIsHovered(true);
        if (target.closest('input, textarea')) {
          setHoverType('input');
        } else if (target.closest('.interactive-card')) {
          setHoverType('card');
        } else {
          setHoverType('button');
        }
      } else {
        setIsHovered(false);
        setHoverType('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateMouse);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300">
      {/* Inner Muted Teal Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-teal-accent"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          scale: isHovered ? (hoverType === 'button' ? 0.5 : 1.4) : 1,
          opacity: isHovered && hoverType === 'button' ? 0.3 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.1 }}
      />

      {/* Outer Restrained Halo */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border border-teal-accent/40 ${
          hoverType === 'button'
            ? 'border-champagne-accent/60 bg-champagne-accent/10 backdrop-blur-[0.5px]'
            : hoverType === 'card'
            ? 'border-teal-accent/50 bg-teal-accent/5'
            : 'bg-teal-accent/5'
        }`}
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 14),
          y: mousePosition.y - (isHovered ? 24 : 14),
          width: isHovered ? (hoverType === 'card' ? 52 : 48) : 28,
          height: isHovered ? (hoverType === 'card' ? 52 : 48) : 28,
          borderColor:
            hoverType === 'button'
              ? '#C6A878'
              : hoverType === 'card'
              ? '#66B7B0'
              : '#66B7B0',
        }}
        transition={{ type: 'spring', damping: 24, stiffness: 240, mass: 0.2 }}
      />
    </div>
  );
};

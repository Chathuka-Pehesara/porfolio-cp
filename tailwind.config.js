/** @type {import('next').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#06090e',
          900: '#0B1018', // Primary background: Deep midnight ink
          850: '#0F1621',
          800: '#131B26', // Secondary: Dark slate
          700: '#1B2633', // Elevated surfaces
          600: '#253445',
        },
        ivory: {
          50: '#FAF8F5',
          100: '#F2F0EA', // Alternative light surface
          200: '#EAE7DF', // Primary text
          300: '#D5D1C6',
        },
        muted: {
          DEFAULT: '#BDC5CF', // Secondary text
          subtle: '#8A96A3',  // Subtle text
        },
        teal: {
          accent: '#66B7B0', // Main accent: Muted teal
          glow: 'rgba(102, 183, 176, 0.25)',
          deep: '#3E7D77',
        },
        champagne: {
          accent: '#C6A878', // Secondary accent: Soft champagne
          glow: 'rgba(198, 168, 120, 0.25)',
          light: '#DEC59C',
        },
        ice: {
          accent: '#819DBB', // Optional cool highlight: Desaturated blue
          glow: 'rgba(129, 157, 187, 0.25)',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'var(--font-manrope)', 'sans-serif'],
        sans: ['var(--font-dmsans)', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
      },
      backgroundImage: {
        'subtle-grid': 'linear-gradient(to right, rgba(234, 231, 223, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(234, 231, 223, 0.02) 1px, transparent 1px)',
        'radial-vignette': 'radial-gradient(ellipse at 50% 30%, #131B26 0%, #0B1018 70%, #06090e 100%)',
      },
      keyframes: {
        softFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        gentleGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        'soft-float': 'softFloat 8s ease-in-out infinite',
        'gentle-glow': 'gentleGlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

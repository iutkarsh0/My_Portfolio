/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './sections/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core surfaces
        ink: '#0A0E14',       // dark mode background
        paper: '#F2F4F7',     // light mode background
        panel: {
          dark: '#11161F',
          light: '#FFFFFF',
        },
        // Brand accents (consistent across both themes)
        signal: '#FF7A45',    // amber — CTAs, highlights ("build indicator")
        wire: '#4FD1C5',      // teal — links, data, connective elements
        wireDeep: '#0F9B93',  // teal, darker — used on light backgrounds
        // Text
        ink2: '#8B92A5',      // muted text, dark mode
        paper2: '#5B6472',    // muted text, light mode
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(rgba(10,14,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(10,14,20,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        blink: 'blink 2s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};

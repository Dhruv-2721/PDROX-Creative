/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          primary: '#080808',
          secondary: '#111111',
          chapter: '#151515',
          card: '#121212',
        },
        gold: {
          primary: '#D4AF37',
          champagne: '#E8D5A3',
          glow: '#B88A36',
          deep: '#7E5E22',
        },
        ivory: {
          primary: '#F5F2EA',
          muted: '#99958C',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Impact"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

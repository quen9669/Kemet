/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070B14',
          900: '#0D1526',
          800: '#142038',
          700: '#1C2B4A',
        },
        gold: {
          300: '#F6DC9D',
          400: '#E6B85C',
          500: '#C8922E',
          600: '#9A6C1B',
        },
        nile: {
          300: '#78FAF0',
          400: '#42F2E6',
          500: '#19C6BC',
          600: '#0E8E87',
        },
        papyrus: {
          100: '#F4ECE0',
          200: '#E2D6C1',
          300: '#C7B9A3',
          400: '#9C8D76',
        },
        coral: {
          400: '#F0715E',
          500: '#E05A47',
          600: '#B83C2B',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        gold: '0 0 28px -6px rgba(230, 184, 92, 0.35)',
        nile: '0 0 28px -6px rgba(25, 198, 188, 0.35)',
        panel: '0 24px 60px rgba(3, 6, 14, 0.78)',
      },
    },
  },
  plugins: [],
};

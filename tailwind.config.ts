import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cult: {
          ink: '#0E1014',
          slate: '#0F172A',
          muted: '#94A3B8',
          surface: '#EDEDED',
          footer: '#E8E8E8',
          accent: '#17AA74',
        },
      },
      borderRadius: {
        cult: '37px',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-jost)', 'sans-serif'],
        sans: ['var(--font-jost)', 'sans-serif'],
      },
      maxWidth: {
        page: '1280px',
        pageWide: '1920px',
      },
    },
  },
  plugins: [],
};

export default config;

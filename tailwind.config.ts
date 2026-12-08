import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cult: {
          ink: '#0E1014',
          slate: '#0F172A',
          muted: 'var(--cult-muted)',
          surface: '#EDEDED',
          footer: '#E8E8E8',
          accent: '#17AA74',
          'accent-on-dark': 'var(--cult-accent-on-dark)',
          'accent-strong': 'var(--cult-accent-strong)',
        },
      },
      borderRadius: {
        cult: '37px',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-jost)', 'sans-serif'],
        nauryz: ['var(--font-nauryz)', 'var(--font-jost)', 'sans-serif'],
        sans: ['var(--font-jost)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

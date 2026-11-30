import type { Config } from 'tailwindcss';

/**
 * Every colour here reads from a CSS variable. Each template sets those
 * variables (and --font-display / --font-body) on its own `.tpl-<slug>`
 * wrapper, so the same utility classes take on each template's palette.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: 'rgb(var(--canvas) / <alpha-value>)',
          deep: 'rgb(var(--canvas-deep) / <alpha-value>)',
        },
        /** Card faces, and light ink on dark surfaces. */
        paper: 'rgb(var(--paper) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--primary) / <alpha-value>)',
          bright: 'rgb(var(--primary-bright) / <alpha-value>)',
          soft: 'rgb(var(--primary-soft) / <alpha-value>)',
          deep: 'rgb(var(--primary-deep) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--secondary) / <alpha-value>)',
          soft: 'rgb(var(--secondary-soft) / <alpha-value>)',
          deep: 'rgb(var(--secondary-deep) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.22em',
        wide: '0.08em',
      },
      borderRadius: {
        card: '2rem',
        tile: '1.25rem',
      },
      boxShadow: {
        soft: '0 18px 40px -24px rgb(34 38 43 / 0.32)',
        lift: '0 26px 60px -30px rgb(34 38 43 / 0.42)',
      },
      backgroundImage: {
        'linen': 'radial-gradient(circle at 1px 1px, rgb(var(--ink) / 0.06) 1px, transparent 0)',
      },
      backgroundSize: {
        linen: '22px 22px',
      },
      keyframes: {
        steam: {
          '0%': { opacity: '0', transform: 'translateY(4px) scaleX(0.9)' },
          '45%': { opacity: '0.55' },
          '100%': { opacity: '0', transform: 'translateY(-14px) scaleX(1.15)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
      },
      animation: {
        steam: 'steam 4s ease-in-out infinite',
        sway: 'sway 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

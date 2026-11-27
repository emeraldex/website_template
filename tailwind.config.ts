import type { Config } from 'tailwindcss';

/**
 * Every colour here reads from a CSS variable declared in src/app/globals.css,
 * so re-theming the whole site is a one-file job.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: 'rgb(var(--parchment) / <alpha-value>)',
          deep: 'rgb(var(--parchment-deep) / <alpha-value>)',
        },
        /** Card faces, and light ink on dark surfaces. */
        paper: 'rgb(var(--paper) / <alpha-value>)',
        jade: {
          DEFAULT: 'rgb(var(--jade) / <alpha-value>)',
          bright: 'rgb(var(--jade-bright) / <alpha-value>)',
          soft: 'rgb(var(--jade-soft) / <alpha-value>)',
          deep: 'rgb(var(--jade-deep) / <alpha-value>)',
        },
        sage: {
          DEFAULT: 'rgb(var(--sage) / <alpha-value>)',
          soft: 'rgb(var(--sage-soft) / <alpha-value>)',
          deep: 'rgb(var(--sage-deep) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-lato)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.22em',
        wide: '0.08em',
      },
      borderRadius: {
        plate: '2rem',
        saucer: '1.25rem',
      },
      boxShadow: {
        china: '0 18px 40px -24px rgb(35 43 33 / 0.32)',
        lift: '0 26px 60px -30px rgb(35 43 33 / 0.42)',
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

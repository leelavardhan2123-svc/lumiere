/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#101014',
        champagne: '#D8BD8A',
        ivory: '#F7F1E8',
        ink: '#0A0A0D',
        base: 'rgb(var(--bg-rgb) / <alpha-value>)',
        soft: 'rgb(var(--bg-soft-rgb) / <alpha-value>)',
        deep: 'rgb(var(--bg-deep-rgb) / <alpha-value>)',
        gold: 'rgb(var(--gold-rgb) / <alpha-value>)',
        'gold-bright': 'rgb(var(--gold-bright-rgb) / <alpha-value>)',
        'gold-deep': 'rgb(var(--gold-deep-rgb) / <alpha-value>)',
        rose: 'rgb(var(--rose-rgb) / <alpha-value>)',
        burgundy: 'rgb(var(--burgundy-rgb) / <alpha-value>)',
        lavender: 'rgb(var(--lavender-rgb) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        hand: ['"Dancing Script"', 'cursive'],
        signature: ['Parisienne', 'cursive'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.2em',
      },
      boxShadow: {
        glow: '0 0 40px rgba(216, 189, 138, 0.25)',
        'glow-strong': '0 0 80px rgba(216, 189, 138, 0.4)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.35)',
      },
      animation: {
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 14s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
        shimmer: 'shimmer 4.5s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        flicker: 'flicker 2.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        flicker: {
          '0%, 100%': { transform: 'scale(1) scaleY(1)', opacity: '1' },
          '40%': { transform: 'scale(1.08) scaleY(1.12)', opacity: '0.92' },
          '70%': { transform: 'scale(0.96) scaleY(0.95)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        chad: {
          black:  '#08090C',
          dark:   '#0D0F14',
          card:   '#12151C',
          border: '#1E2330',
          muted:  '#2A3045',
          yellow: '#F5C542',
          green:  '#22C55E',
          red:    '#EF4444',
          blue:   '#3B82F6',
          text:   '#E2E8F0',
          sub:    '#94A3B8',
        },
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body:    ['var(--font-inter)', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'ticker':         'ticker 30s linear infinite',
        'ticker-reverse': 'tickerReverse 35s linear infinite',
        'pulse-slow':     'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow':           'glow 2s ease-in-out infinite',
        'float':          'float 6s ease-in-out infinite',
      },
      keyframes: {
        ticker:        { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        tickerReverse: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        glow:          { '0%, 100%': { boxShadow: '0 0 20px rgba(245,197,66,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(245,197,66,0.6)' } },
        float:         { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231E2330' fill-opacity='0.4'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;

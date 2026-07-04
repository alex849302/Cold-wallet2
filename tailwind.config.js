/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50:  '#27272A',
          100: '#1C1C1F',
          200: '#141417',
          300: '#0E0E11',
          400: '#08090A',
        },
        neon: {
          green:  '#00E676',
          blue:   '#2979FF',
          red:    '#FF6B6B',
          amber:  '#FFC107',
          purple: '#9945FF',
          orange: '#F7931A',
          teal:   '#26A17B',
          indigo: '#627EEA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'pulse-slow':  'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':   'spin 3s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'slide-up':    'slideUp 0.4s ease-out',
        'fade-in':     'fadeIn 0.3s ease-out',
        'scale-in':    'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shimmer':     'shimmer 1.8s infinite',
        'pulse-ring':  'pulseRing 2s ease-out infinite',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        slideUp:    { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:     { from: { opacity: 0 }, to: { opacity: 1 } },
        scaleIn:    { from: { opacity: 0, transform: 'scale(0.92)' }, to: { opacity: 1, transform: 'scale(1)' } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseRing:  { '0%': { transform: 'scale(0.85)', opacity: 0.6 }, '100%': { transform: 'scale(1.6)', opacity: 0 } },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-green':  '0 0 24px rgba(0,230,118,0.18), 0 0 48px rgba(0,230,118,0.06)',
        'glow-blue':   '0 0 24px rgba(41,121,255,0.22), 0 0 48px rgba(41,121,255,0.08)',
        'glow-red':    '0 0 24px rgba(255,107,107,0.18), 0 0 48px rgba(255,107,107,0.06)',
        'card':        '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}

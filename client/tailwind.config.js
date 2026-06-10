/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50:  '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        navy: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        brand: {
          primary:   '#0d9488',
          secondary: '#0f172a',
          accent:    '#f59e0b',
          light:     '#f0fdfa',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':      'fadeIn 0.6s ease-out',
        'slide-up':     'slideUp 0.6s ease-out',
        'slide-down':   'slideDown 0.4s ease-out',
        'scale-in':     'scaleIn 0.3s ease-out',
        'float':        'float 3s ease-in-out infinite',
        'pulse-slow':   'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'gradient':     'gradient 6s ease infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' },                          to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        scaleIn:   { from: { opacity: '0', transform: 'scale(0.9)' }, to: { opacity: '1', transform: 'scale(1)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' },       '50%': { transform: 'translateY(-10px)' } },
        gradient:  { '0%,100%': { backgroundPosition: '0% 50%' },     '50%': { backgroundPosition: '100% 50%' } },
      },
      backgroundSize: { '300%': '300%' },
      boxShadow: {
        'glow':    '0 0 20px rgba(13,148,136,0.3)',
        'glow-lg': '0 0 40px rgba(13,148,136,0.2)',
        'card':    '0 4px 24px rgba(15,23,42,0.08)',
        'card-hover': '0 12px 40px rgba(15,23,42,0.15)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#0a0e1a',
          800: '#0f172a',
          700: '#1a2340',
          600: '#243050',
        },
        accent: {
          DEFAULT: '#f59e0b',
          light: '#fbbf24',
          dark: '#d97706',
        },
        success: {
          DEFAULT: '#22c55e',
          light: '#4ade80',
        },
        danger: {
          DEFAULT: '#ef4444',
          light: '#f87171',
        },
      },
      keyframes: {
        glow: {
          '0%, 100%': {
            boxShadow: '0 0 20px 4px rgba(245, 158, 11, 0.3), 0 0 60px 8px rgba(245, 158, 11, 0.1)',
          },
          '50%': {
            boxShadow: '0 0 30px 8px rgba(245, 158, 11, 0.5), 0 0 80px 16px rgba(245, 158, 11, 0.2)',
          },
        },
        'glow-recording': {
          '0%, 100%': {
            boxShadow: '0 0 30px 8px rgba(239, 68, 68, 0.5), 0 0 80px 16px rgba(239, 68, 68, 0.2)',
          },
          '50%': {
            boxShadow: '0 0 50px 16px rgba(239, 68, 68, 0.7), 0 0 120px 32px rgba(239, 68, 68, 0.3)',
          },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        glow: 'glow 2.5s ease-in-out infinite',
        'glow-recording': 'glow-recording 1s ease-in-out infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
      },
    },
  },
  plugins: [],
};

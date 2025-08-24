/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f7f8ff',
          100: '#eef0ff',
          200: '#dfe4ff',
          300: '#c5ceff',
          400: '#9fb0ff',
          500: '#7a93ff',
          600: '#5b74e6',
          700: '#495ec0',
          800: '#3b4d98',
          900: '#334279',
        },
        accent: {
          50: '#fdf7ff',
          100: '#faecff',
          200: '#f4d6ff',
          300: '#e7b3ff',
          400: '#d089ff',
          500: '#b65fff',
          600: '#9546e6',
          700: '#7638b8',
          800: '#5e2f8f',
          900: '#4d2973',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(20, 30, 70, 0.15), 0 6px 18px -8px rgba(20, 30, 70, 0.12)',
        inset: 'inset 0 1px 2px rgba(0,0,0,0.06)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        pop: {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
        check: {
          '0%': { transform: 'scale(0)', opacity: 0 },
          '60%': { transform: 'scale(1.1)', opacity: 1 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },
      animation: {
        fadeIn: 'fadeIn 300ms ease-out',
        slideUp: 'slideUp 250ms ease-out',
        pop: 'pop 200ms ease-out',
        shimmer: 'shimmer 1.2s linear infinite',
        check: 'check 220ms ease-out',
      },
    },
  },
  plugins: [],
}


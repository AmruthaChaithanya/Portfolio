/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: '#060912',
        surface: '#0d1221',
        accent: '#38bdf8',
        accent2: '#818cf8',
        accent3: '#34d399',
        muted: '#8896b0',
      },
      animation: {
        'blob-float': 'blobFloat 12s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-dot': 'pulse 2s infinite',
        'blink': 'blink 1s infinite',
      },
      keyframes: {
        blobFloat: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-30px) scale(1.05)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.95)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

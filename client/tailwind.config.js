/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glacier: '#8ba3b5',
        'glacier-dark': '#5c7487',
        dark: '#1e252b',
        darker: '#161b20',
        'light-glass': 'rgba(255, 255, 255, 0.03)',
        'border-glass': 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
      },
      letterSpacing: {
        widest: '.2em',
        crazy: '.4em',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37',
        'rose-gold': '#B76E79',
        dark: '#0A0A0A',
        darker: '#050505',
        'light-glass': 'rgba(255, 255, 255, 0.05)',
        'border-glass': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        sans: ['Jost', 'sans-serif'],
        serif: ['Cinzel', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#03111f', // Deep dark blue
        surface: 'rgba(255, 255, 255, 0.05)', // Glassmorphism base
        surfaceHover: 'rgba(255, 255, 255, 0.1)',
        primary: '#38bdf8', // Cyan / Energie Vitale
        accent: '#ebd58d', // Or doux / Gold
        accentDark: '#cfa94a', // Or foncé
        textMain: '#ffffff',
        textMuted: '#cbd5e1'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}

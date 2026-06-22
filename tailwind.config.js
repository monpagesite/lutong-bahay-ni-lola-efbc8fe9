/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513',
        secondary: '#D2691E',
        accent: '#DC143C',
        'accent-dark': '#B8102A',
        background: '#FFF8F0',
        surface: '#FFEFD5',
        text: '#2C1810',
        'text-muted': '#8B7355',
        border: '#E8D4B8',
      },
      fontFamily: {
        heading: ['Crimson Text', 'serif'],
        body: ['Karla', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
    },
  },
  plugins: [],
}

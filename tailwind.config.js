/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./templates/**/*.{js,ts,jsx,tsx}",
    "./content/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-onest)", "sans-serif"],
        display: ["var(--font-onest)", "sans-serif"],
      },
      colors: {
        // Redizajn v3 — "atmosfera": Espresso / Oat / Deep Moss (boja zidova)
        "night": "#2B1D16",
        "night-soft": "#38281C",
        "cream": "#E9DFCF",
        "cream-dim": "#C9BCA8",
        "moss": "#3D5B45",
        "moss-deep": "#2F4836",
        "moss-light": "#8FAE93",
        "sage": "#3D5B45",
        "sage-deep": "#2F4836",
        "linen": "#F2ECE2",
        "espresso": "#2B1D16",
        "paper": "#FFFFFF",
        "ink": "#0F1216",
        "pine": "#0F2C25",
        "brass": "#0F1216",
        "brass-light": "#4b5563",
        "red": '#D00000',
        "black": '#000000',
        "white": '#FFFFFF',
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
        "medium-jungle": '#0F2C25',
        "grey-green": '#5A706C',
        "quick-silver": '#A6AB9F',
        "bright-grey": '#E9E9E9',
        "jasper": '#D23939',
        "dark-text": "#0F1216",
        "light-text": "#25272B",
        "card-bg": "#F8F8F8",
        "cta-color": "#EE770F",
        "brand-color": "#0A3264",
        "bg": "#FFFFFF"
      },
      aspectRatio: {
        '4/5': '4 / 5',
        '3/4': '3 / 4'
      },
      fontSize: {
        14: '14px',
      },
      backgroundColor: {
        'main-bg': '#E9E9E9'
      },
      borderWidth: {
        1: '1px',
      },
      borderColor: {
        color: 'rgba(0, 0, 0, 0.1)',
      },
      width: {
        400: '400px',
        760: '760px',
        780: '780px',
        800: '800px',
        1000: '1000px',
        1200: '1200px',
        1400: '1400px',
      },
      height: {
        80: '80px',
      },
      minHeight: {
        590: '590px',
      },
    },
  },
  plugins: [],
}

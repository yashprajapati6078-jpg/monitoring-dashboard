/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // We can add custom branding color palettes here if needed
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          550: '#8b5cf6', // Indigo-like violet
          500: '#6366f1', // Indigo base
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-indigo': '0 0 15px rgba(99, 102, 241, 0.15)',
        'glow-emerald': '0 0 15px rgba(16, 185, 129, 0.15)',
        'glow-rose': '0 0 15px rgba(244, 63, 94, 0.15)',
        'glow-amber': '0 0 15px rgba(245, 158, 11, 0.15)',
      },
    },
  },
  plugins: [],
}

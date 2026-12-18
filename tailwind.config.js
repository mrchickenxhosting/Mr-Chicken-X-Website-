/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626', // Main primary red accent
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        fb: {
          bg: '#F0F2F5',      // Facebook light surface background
          card: '#FFFFFF',    // Facebook clean white card
          hover: '#E4E6EB',   // Facebook hover gray
          border: '#E4E6EB',  // Facebook subtle border
          text: '#050505',    // Facebook dark text
          muted: '#65676B',   // Facebook secondary text
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'fb': '0 1px 2px rgba(0, 0, 0, 0.1)',
        'fb-card': '0 1px 2px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.05)',
        'fb-hover': '0 8px 24px rgba(220, 38, 38, 0.12)',
      }
    },
  },
  plugins: [],
}

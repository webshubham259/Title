/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FDFBF7',
          100: '#F9F5EC',
          200: '#F2EBDC',
          300: '#E6DAC4',
          400: '#D6C4A6',
          500: '#BFAB8A',
        },
        espresso: {
          950: '#14100E',
          900: '#221914',
          800: '#2E241E',
          700: '#3B281B',
          600: '#4A3323',
          500: '#5C3826',
        },
        amberGold: {
          500: '#8C5E14',
          600: '#B4781C',
        }
      },
      fontFamily: {
        cherry: ['"Cherry Bomb One"', 'cursive', 'sans-serif'],
        sans: ['Geist', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'paper': '0 2px 8px -2px rgba(59, 40, 27, 0.05), 0 12px 24px -6px rgba(59, 40, 27, 0.08)',
        'paper-lg': '0 10px 30px -10px rgba(59, 40, 27, 0.12), 0 20px 40px -15px rgba(59, 40, 27, 0.08)',
        'liquid': 'inset 0 1px 1px rgba(255, 255, 255, 0.6), inset 0 -1px 1px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(59, 40, 27, 0.15)',
      }
    },
  },
  plugins: [],
}

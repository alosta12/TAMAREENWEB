/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './components/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#caff5e',
          500: '#abe225',
          600: '#8cb81d',
          900: '#2a3a05',
          glow: '#abe225',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

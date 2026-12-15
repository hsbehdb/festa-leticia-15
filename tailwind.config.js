/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#120B29',
          900: '#1D113D',
          card: 'rgba(43, 23, 77, 0.55)',
        },
        gold: {
          DEFAULT: '#E8C374',
          light: '#F6D365',
        },
        lavender: '#9B6BCC',
        blush: '#C77DBA',
        pearl: '#FFF8E7',
        mist: '#D3C4E8',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        poetic: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        chilli: { DEFAULT: '#8E3027', dark: '#742620', light: '#B5483C' },
        turmeric: { DEFAULT: '#E5B642', light: '#F2D58A' },
        cream: { DEFAULT: '#F5EBDD', deep: '#EADCC6', paper: '#FBF6EE' },
        leaf: { DEFAULT: '#526647', light: '#6E8A5E' },
        maroon: { DEFAULT: '#612C2A', soft: '#7A4A46' },
      },
      fontFamily: {
        display: ['"Rozha One"', 'Georgia', 'serif'],
        serif: ['"Noto Serif"', 'Georgia', 'serif'],
        sans: ['"Noto Sans"', '"Noto Sans Telugu"', '"Noto Sans Tamil"', '"Noto Sans Kannada"', '"Noto Sans Devanagari"', '"Noto Sans Malayalam"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { jar: '0 10px 30px -12px rgba(97,44,42,0.35)' },
    },
  },
  plugins: [],
}

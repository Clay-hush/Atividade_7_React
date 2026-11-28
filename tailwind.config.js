/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] }, colors: { ink: '#1e3028', leaf: '#4b7558', paper: '#f6f7f3' }, boxShadow: { soft: '0 12px 40px rgba(38, 55, 44, 0.07)' } } },
  plugins: [],
}

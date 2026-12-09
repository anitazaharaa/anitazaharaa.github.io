/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        bg: '#F4F9FF', ink: '#1F2A44', muted: '#5B6785',
        sun: '#FFC93C', sky: '#4DA3FF', pink: '#FF7AA8', mint: '#3FD9A0', lilac: '#B7A1FF'
      },
      fontFamily: {
        display: ['"Baloo 2"', 'sans-serif'],
        sans: ['Nunito', 'sans-serif']
      }
    }
  }
}
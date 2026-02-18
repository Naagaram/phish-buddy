/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif']
      },
      colors: {
        bg: '#07121f',
        card: '#102438',
        stroke: '#1d3a52',
        danger: '#ff4d6d',
        warn: '#ffc857',
        safe: '#3ddc97',
        cyan: '#55d6ff'
      },
      boxShadow: {
        glow: '0 0 30px rgba(85, 214, 255, 0.2)'
      }
    },
  },
  plugins: [],
}

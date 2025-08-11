/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cyberblack: '#0a0a0a',
        neon: '#00ffff',
      },
      boxShadow: {
        neon: '0 0 10px #00ffff',
      },
    },
  },
  plugins: [],
}
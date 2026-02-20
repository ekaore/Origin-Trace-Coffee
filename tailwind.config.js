/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f5f0e6',
        cream: '#ebe4d6',
        soil: '#2c2416',
        bark: '#4a3c2a',
        muted: '#8b7355',
        baked: '#a67c52',
        moss: '#2d4a3e',
        indigo: '#2c3e50',
        border: '#c4b49a',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
};

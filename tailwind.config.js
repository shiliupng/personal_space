/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        planet: {
          blue: '#4A90D9',
          green: '#7CB342',
          orange: '#FFB74D',
          purple: '#9C27B0',
          cyan: '#26C6DA',
        },
        sky: {
          light: '#87CEEB',
          dark: '#1A1A2E',
        }
      },
      borderRadius: {
        'cartoon': '1rem',
        'cartoon-lg': '1.5rem',
      },
      boxShadow: {
        'cartoon': '0 4px 14px 0 rgba(0, 0, 0, 0.15)',
        'cartoon-lg': '0 8px 30px 0 rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}
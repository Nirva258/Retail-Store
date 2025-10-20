/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
       
        brown: {
          700: '#4A2C2A', 
          800: '#3A1C1A', 
        },
        gray: {
          600: '#666666', 
          700: '#4A4A4A', 
        },
        white: '#ffffff', 
      },
    },
  },
  plugins: [],
}
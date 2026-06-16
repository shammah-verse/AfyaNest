/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#00B4D8', // Vibrant Teal/Blue
        primaryDark: '#0077B6',
        secondary: '#90E0EF', 
        background: '#F8FAFC', // Sleek off-white
        brand: '#0F172A', // Navy Blue
        brandLight: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
    },
    screens: {
      xs: '331px',
      sm: '480px',
      md: '768px',
      lg: '1124px',
      xl: '1440px',
    },
  },
  plugins: [],
};

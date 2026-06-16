/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#128ef3', // Primary color
        primaryDark: '#0075d4',
        secondary: '#75c6fc', // Secondary color
        background: '#f7f7f7', // Background color
        brand: '#1d4d85',
        brandLight: '#84ceff',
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

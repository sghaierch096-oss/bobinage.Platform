/****** Tailwind CSS Config ******/
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#f7f9fb',
          primary: '#3b82f6',
          secondary: '#64748b',
          accent: '#22c55e',
        },
      },
    },
  },
  plugins: [],
}

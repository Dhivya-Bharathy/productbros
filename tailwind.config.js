/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#FF0000',
        'brand-dark': '#0A0A0A',
        'brand-gray': '#1A1A1A',
      },
    },
  },
  plugins: [],
}

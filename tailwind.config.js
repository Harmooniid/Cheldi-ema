/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        "base-font": "#212121",
        "base-orange": "#DB7B2C",
        "base-pink": "#FFEFE3",
        "base-pink-2": "#FFE3CE",
        "base-orange-1": "#FFF8F3",
        "base-harmooni": "#11C0C5",
        "gradient": "linear-gradient(180deg, #FFEFE3 0%, rgba(255, 255, 255, 0.00) 100%);"
      },
    },
  },
  plugins: [],
}
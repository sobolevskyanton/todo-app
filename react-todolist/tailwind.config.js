/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Указываем Tailwind, где искать наши классы
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

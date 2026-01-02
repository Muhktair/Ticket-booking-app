/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Custom fonts
        jeju: ['JejuMyeongjo', 'serif'],
        roboto: ['Roboto', 'sans-serif'],
        road: ['"Road Rage"', 'cursive'],
      },
    },
  },
  plugins: [],
}

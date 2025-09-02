/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#b6d6ff",
          300: "#8bbcff",
          400: "#5f9dff",
          500: "#3d7fff",
          600: "#2e63f0",
          700: "#274ec2",
          800: "#223f98",
          900: "#1d3579"
        }
      }
    },
  },
  plugins: [],
}

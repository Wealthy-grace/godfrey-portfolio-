/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#FFA500',
        'secondary': '#A9A9A9',
        'tertiary': '#000000',
        'quaternary': '#F5F5F5',
        'quinary': '#FFA500',
        'senary': '#A9A9A9',
        'septenary': '#000000',
        'octonary': '#F5F5F5',
      },
    },
  },
  plugins: [],
}
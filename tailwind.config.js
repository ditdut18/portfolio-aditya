/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#112D23",   // Hijau tua
        secondary: "#F4F1E8", // Krem background
        accent: "#D98852",    // Oranye bata
        surface: "#FFFFFF",   // Putih
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      }
    },
  },
  plugins: [],
}
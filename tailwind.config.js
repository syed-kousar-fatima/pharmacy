/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#059669", // Emerald 600
        secondary: "#10b981", // Emerald 500
        accent: "#f59e0b", // Amber 500
        dark: "#1f2937", // Gray 800
      },
    },
  },
  plugins: [],
}

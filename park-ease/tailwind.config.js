/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1d4ed8",
          light: "#3b82f6",
          dark: "#1e40af"
        },
        ash: {
          DEFAULT: "#f3f4f6",
          dark: "#e5e7eb"
        }
      },
      boxShadow: {
        soft: "0 8px 20px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

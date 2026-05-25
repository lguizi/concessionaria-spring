/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        graphite: "#111113",
        champagne: "#d8b46a",
        racing: "#0e7c66"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(216, 180, 106, 0.22)"
      }
    }
  },
  plugins: []
};


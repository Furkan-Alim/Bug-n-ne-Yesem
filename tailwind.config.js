/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF9F0",
        cream2: "#FEF9F3",
        accent: "#FF6B00",
        accent2: "#F27A1A",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.06)",
        float: "0 12px 40px rgba(255,107,0,0.12)",
      },
      keyframes: {
        heroFloat: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        heroDrift: {
          "0%, 100%": { transform: "scale(1.08) translate(0, 0)" },
          "33%": { transform: "scale(1.12) translate(1%, -1%)" },
          "66%": { transform: "scale(1.1) translate(-1%, 1%)" },
        },
      },
      animation: {
        "hero-float": "heroFloat 4.8s ease-in-out infinite",
        "hero-drift": "heroDrift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

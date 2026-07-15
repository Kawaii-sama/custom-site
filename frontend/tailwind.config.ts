import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel palette — the "cute AI" theme
        lavender: {
          50: "#FAF9FF",
          100: "#F1EEFC",
          200: "#E7E3FC",
          300: "#D3CBFA",
          400: "#B7AEFF",
          500: "#7C6FF0", // primary
          600: "#6555DE",
          700: "#4E3FC2",
        },
        mint: {
          50: "#EAFBF7",
          100: "#DFF6F1",
          200: "#BFEEE5",
          300: "#9BE8DA",
          400: "#7FE8D4",
          500: "#5FCBB8",
          600: "#3FA697",
        },
        blush: {
          50: "#FEF1F5",
          100: "#FCE7EE",
          200: "#FBC9D9",
          300: "#F5B8CC",
          400: "#F5A9C0",
          500: "#EE85A6",
          600: "#DD6690",
        },
        ink: {
          50: "#EDEBFA",
          400: "#A29CC0",
          500: "#6B6584",
          700: "#2B2640",
          900: "#14121F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        xl2: "22px",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        drift: {
          "0%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(30px, -20px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        blink: {
          "0%, 90%, 100%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.1)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        "spin-slow": "spinSlow 40s linear infinite",
        "spin-slow-rev": "spinSlow 60s linear infinite reverse",
        blink: "blink 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

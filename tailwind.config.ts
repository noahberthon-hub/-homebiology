import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50:  "#faf8f5",
          100: "#f5f0e8",
          200: "#ede4d4",
          300: "#dfd2bc",
          400: "#ccb99d",
          500: "#b89d80",
          600: "#9e8066",
          700: "#7d6350",
          800: "#5c4a3c",
          900: "#3d3028",
        },
        forest: {
          50:  "#f2f7f4",
          100: "#ddeee4",
          200: "#b8dcc9",
          300: "#87c4a6",
          400: "#57a883",
          500: "#3a8e6a",
          600: "#2c7255",
          700: "#245c45",
          800: "#1e4a39",
          900: "#193d30",
        },
        cream: "#faf8f5",
        charcoal: "#1c1917",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans:  ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card:       "0 4px 24px -4px rgba(28,25,23,0.08)",
        "card-hover":"0 12px 40px -8px rgba(28,25,23,0.16)",
        modal:      "0 24px 80px -12px rgba(28,25,23,0.24)",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
  ],
};

export default config;

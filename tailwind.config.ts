import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Primary brand — origami orange (matches "Content" + logo)
        brand: {
          50: "#fff4ed",
          100: "#ffe6d4",
          200: "#fdc9a8",
          300: "#fba771",
          400: "#f87d38",
          500: "#f15a22",
          600: "#d8470f",
          700: "#b3380e",
          800: "#8f2f13",
          900: "#742a13",
          950: "#3f1106",
        },
        // Secondary — origami blue (matches "Mesh" + logo)
        accent: {
          50: "#eef5fc",
          100: "#d9e8f8",
          200: "#b6d2f0",
          300: "#86b3e4",
          400: "#4f8bd0",
          500: "#2a6abb",
          600: "#1c4c8b",
          700: "#193f70",
          800: "#17355c",
          900: "#162e4e",
          950: "#0e1c32",
        },
        // Warm paper accent from the logo
        cream: {
          50: "#fdfcf8",
          100: "#faf6ea",
          200: "#f1ead6",
          300: "#e6d8b8",
          400: "#d6c08f",
          500: "#c4a86a",
          600: "#a98a4e",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(241, 90, 34, 0.5)",
        "glow-blue": "0 0 60px -15px rgba(28, 76, 139, 0.5)",
        card: "0 1px 3px rgba(0,0,0,0.05), 0 12px 40px -12px rgba(0,0,0,0.12)",
        glass:
          "inset 0 1px 0 0 rgba(255,255,255,0.12), inset 0 0 0 1px rgba(255,255,255,0.04), 0 12px 40px -12px rgba(0,0,0,0.45)",
        "glass-light":
          "inset 0 1px 0 0 rgba(255,255,255,0.6), 0 12px 40px -16px rgba(15,23,42,0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.8s ease both",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

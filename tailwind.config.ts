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
        brand: {
          50: "#eaf1ff",
          100: "#d4e2ff",
          200: "#aec8ff",
          300: "#7da4ff",
          400: "#4d7bff",
          500: "#2563ff",
          600: "#1347f5",
          700: "#0f37d8",
          800: "#142db0",
          900: "#162a8c",
          950: "#101a52",
        },
        accent: {
          50: "#fff0f1",
          100: "#ffdde0",
          200: "#ffc0c5",
          300: "#ff949c",
          400: "#ff5560",
          500: "#f01f2d",
          600: "#cf0f1d",
          700: "#ac0d18",
          800: "#8e1018",
          900: "#76131a",
          950: "#41050a",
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
        glow: "0 0 60px -15px rgba(37, 99, 255, 0.5)",
        "glow-red": "0 0 60px -15px rgba(240, 31, 45, 0.5)",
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

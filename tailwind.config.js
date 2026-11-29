/** @type {import('tailwindcss').Config} */

import tailwindScrollbar from "tailwind-scrollbar";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        display: ["Geist", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Graphite ramp for every surface and text role
        ink: {
          50: "#ededed",
          100: "#f4f4f5",
          200: "#e4e4e6",
          300: "#a1a1a6",
          400: "#8e8e94",
          500: "#6b6b6b",
          600: "#525252",
          700: "#3a3a3d",
          800: "#232325",
          900: "#19191b",
          950: "#141415",
        },
        // Signal amber: the single accent
        brand: {
          50: "#fdf6e7",
          100: "#faebc8",
          200: "#f4d68f",
          300: "#ecbc5a",
          400: "#e3a43a",
          500: "#d18a1f",
          600: "#a8690f",
          700: "#8a540c",
          800: "#6c410b",
          900: "#4f300a",
        },
      },
      boxShadow: {
        glow: "none",
        "glow-sm": "none",
        card: "0 1px 2px rgba(0,0,0,.05)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(#e3a43a, #e3a43a)",
        "hero-glow": "none",
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        reveal: "reveal .4s cubic-bezier(.22,1,.36,1) both",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [tailwindScrollbar],
};

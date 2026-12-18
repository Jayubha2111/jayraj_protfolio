/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "Inter", "sans-serif"],
      },
      colors: {
        gold: { DEFAULT: "#cda24b", light: "#e8c978", dark: "#9a7627" },
        ink: { DEFAULT: "#0a0a0a", 2: "#111111", 3: "#171717", 4: "#222222" },
        ivory: { DEFAULT: "#f5efe3", 2: "#ebe3d2" },
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 28s linear infinite" },
    },
  },
  plugins: [],
};

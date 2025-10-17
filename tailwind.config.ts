import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./styles/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f5f5ff",
          100: "#e7e7ff",
          200: "#c7c8ff",
          300: "#a4a6ff",
          400: "#7a7dff",
          500: "#5558ff",
          600: "#3d3fe0",
          700: "#2f31b4",
          800: "#1f2177",
          900: "#14164d"
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;

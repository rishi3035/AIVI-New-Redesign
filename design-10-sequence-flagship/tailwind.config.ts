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
        background: "#FAFAF7",
        surface: "#FFFFFF",
        accent: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#EA580C", // Vibrant warm AIVI orange
          600: "#C2410C",
          700: "#9A3412",
          800: "#7C2D12",
          900: "#431407",
        },
        stoneInk: {
          950: "#141312",
          900: "#1A1918",
          800: "#2B2926",
          700: "#45423D",
          600: "#635F58",
          500: "#807B72",
          400: "#A8A296",
          300: "#CCC6B8",
          200: "#E5E2D8",
          100: "#F2EFE8",
          50: "#FAF9F5",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Instrument Serif", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        "editorial": "0 20px 45px -15px rgba(20, 19, 18, 0.07), 0 0 0 1px rgba(229, 226, 216, 0.8)",
        "editorial-hover": "0 28px 60px -15px rgba(20, 19, 18, 0.12), 0 0 0 1px rgba(234, 88, 12, 0.3)",
        "pill": "0 2px 10px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(229, 226, 216, 0.9)",
      }
    },
  },
  plugins: [],
};

export default config;

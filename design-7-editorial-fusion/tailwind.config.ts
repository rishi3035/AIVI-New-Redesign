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
        background: "#FAFAF7", // Sequence Ivory White
        surface: "#FFFFFF",
        surfaceSubtle: "#F4F4EE",
        stoneInk: {
          950: "#141312",
          900: "#1A1918",
          800: "#2D2B28",
          700: "#45423D",
          600: "#635F58",
          500: "#807B72",
          400: "#A39E94",
          300: "#C7C2B8",
          200: "#E3DFD5",
          100: "#EFECE4",
          50: "#F7F5EE",
        },
        accent: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#EA580C", // AIVI Orange Accent
          600: "#C2410C",
          700: "#9A3412",
        },
        emeraldGlow: {
          500: "#0D9B8A",
          600: "#0A7D6F",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "Newsreader", "Georgia", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        "editorial": "0 20px 40px -15px rgba(20, 19, 18, 0.05), 0 0 0 1px rgba(20, 19, 18, 0.05)",
        "editorial-hover": "0 25px 50px -12px rgba(20, 19, 18, 0.10), 0 0 0 1px rgba(20, 19, 18, 0.08)",
        "capsule": "0 4px 20px -2px rgba(20, 19, 18, 0.06), 0 0 0 1px rgba(20, 19, 18, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;

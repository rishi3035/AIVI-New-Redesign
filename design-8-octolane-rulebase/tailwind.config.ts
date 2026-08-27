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
        obsidian: {
          950: "#080808",
          900: "#0E0E0E",
          800: "#171717",
          700: "#242424",
          600: "#383838",
        },
        stoneRelief: {
          50: "#FDFCFB",
          100: "#F7F6F2",
          200: "#ECEAE1",
          300: "#DDD9CC",
          400: "#B8B3A3",
          500: "#8C8675",
        },
        octoAmber: {
          500: "#F76B15",
          600: "#E05505",
          700: "#BA4000",
        },
        emeraldSovereign: {
          500: "#0D9B8A",
          600: "#0A7D6F",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        editorial: ["var(--font-editorial)", "Instrument Serif", "Playfair Display", "Georgia", "serif"],
        code: ["var(--font-code)", "Geist Mono", "JetBrains Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        "rulebase-card": "0 20px 40px -15px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)",
        "floating-pill": "0 10px 30px -5px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06)",
      }
    },
  },
  plugins: [],
};

export default config;

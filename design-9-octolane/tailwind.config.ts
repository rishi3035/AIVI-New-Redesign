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
        canvas: "#FFFFFF",
        cardBg: "#F4F5F7",
        ink: {
          900: "#141414",
          800: "#202020",
          700: "#333333",
          500: "#666666",
          400: "#8C8C8C",
          200: "#E5E5E5",
          100: "#F0F0F0",
        },
        octo: {
          orange: "#F76B15",
          orangeLight: "#FFB082",
          orangeSubtle: "#FFE8D7",
          dark: "#101010",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        editorial: ["var(--font-editorial)", "Instrument Serif", "Georgia", "serif"],
        code: ["var(--font-code)", "Geist Mono", "JetBrains Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        "octo-pill": "0 0 0 0.5px rgba(10, 11, 13, 0.09), 0 2px 6px rgba(10, 11, 13, 0.06)",
        "octo-card": "0 0 0 0.5px rgba(10, 11, 13, 0.08), 0 4px 20px -4px rgba(10, 11, 13, 0.05)",
      }
    },
  },
  plugins: [],
};

export default config;

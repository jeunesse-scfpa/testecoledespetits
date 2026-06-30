import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EC",
        butter: "#F8E6B8",
        honey: "#D99032",
        clay: "#BD6B4E",
        sage: "#7D9A83",
        spruce: "#23443C",
        sky: "#DCEEF2",
        ink: "#27312F"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 22px 60px rgba(36, 48, 44, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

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
        // ── Logo-accurate brand palette ──────────────────────────────────────
        cream:  "#FDF8F0",  // warm page background
        butter: "#F5E9CF",  // light warm tint
        honey:  "#E6B430",  // logo gold flower
        clay:   "#E07348",  // logo coral flower
        sage:   "#6AAA55",  // logo grass / divider green
        spruce: "#1D2D48",  // logo navy (figures + wordmark) — primary brand
        sky:    "#E5F3E1",  // light sage tint
        ink:    "#1A2540",  // body text (dark navy)
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 22px 60px rgba(29, 45, 72, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

/**
 * Design tokens extracted from the Durable site (content/theme.json).
 * Palette pairs are {bg, accent}: teal→ink, black→ink, sand→ink, ink→white.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2B5038", // brand primary (barely used in UI)
        secondary: "#D46147",
        teal: "#6DC7BE", // palette color1 — actual accent
        ink: "#1E1A1A", // palette color4 — body text + dark sections
        sand: "#F3EDE6", // palette color3 — light section bg
      },
      fontFamily: {
        heading: ["'Inter Tight'", "'Noto Kufi Arabic'", "sans-serif"],
        sans: ["'Open Sans'", "'Noto Sans Arabic'", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem", // cornerRadius: "large"
      },
    },
  },
  plugins: [],
};

export default config;

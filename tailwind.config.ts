import type { Config } from "tailwindcss";

/**
 * RTD luxury design system — shared palette with the concierge platform
 * (concierge.rtd.sa) so both properties read as one brand.
 * Base: deep charcoal/black. Accent: soft gold. Surfaces: warm ivory.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#101012",
          50: "#f6f6f7",
          100: "#e6e6e8",
          800: "#1c1c1f",
          900: "#141416",
          950: "#0b0b0d",
        },
        gold: {
          DEFAULT: "#c9a86a",
          light: "#e2cd9e",
          dark: "#a8854a",
          50: "#fbf7ee",
          100: "#f3e8cf",
        },
        ivory: {
          DEFAULT: "#f7f4ee",
          warm: "#fbf9f4",
          deep: "#ede7da",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        luxe: "0 20px 60px -20px rgba(16, 16, 18, 0.35)",
        card: "0 8px 30px -12px rgba(16, 16, 18, 0.18)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #e2cd9e 0%, #c9a86a 45%, #a8854a 100%)",
        "charcoal-gradient": "linear-gradient(160deg, #1c1c1f 0%, #101012 60%, #0b0b0d 100%)",
        "hero-glow": "radial-gradient(70% 60% at 70% 20%, rgba(200,163,91,0.18) 0%, rgba(16,16,18,0) 60%)",
      },
    },
  },
  plugins: [],
};

export default config;

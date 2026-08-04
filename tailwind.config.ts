import type { Config } from "tailwindcss";

/**
 * RTD Premium Ride design system, from the company's visual identity:
 * teal/mint accent (logo), deep charcoal base (hero photography), warm
 * off-white surfaces.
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
        teal: {
          DEFAULT: "#2ec4b6",
          light: "#7fded4",
          dark: "#1e9c8f",
          50: "#effbf9",
          100: "#d5f4f0",
        },
        ivory: {
          DEFAULT: "#f7f5f0",
          warm: "#fbfaf6",
          deep: "#edeae2",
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
        "accent-gradient": "linear-gradient(135deg, #7fded4 0%, #2ec4b6 45%, #1e9c8f 100%)",
        "charcoal-gradient": "linear-gradient(160deg, #1c1c1f 0%, #101012 60%, #0b0b0d 100%)",
        "hero-glow": "radial-gradient(70% 60% at 70% 20%, rgba(46,196,182,0.16) 0%, rgba(16,16,18,0) 60%)",
      },
    },
  },
  plugins: [],
};

export default config;

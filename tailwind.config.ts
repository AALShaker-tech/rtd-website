import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Same values as the CSS variables in globals.css — literal hex here so
      // Tailwind opacity modifiers (mint/60 etc.) work.
      colors: {
        night: "#000000",
        charcoal: "#1C1917",
        mint: "#6EC9BE",
        cream: "#F5EFE9",
      },
      fontFamily: {
        sans: ["var(--font-arabic)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        headline: "0.06em",
      },
      maxWidth: {
        site: "72rem",
      },
      keyframes: {
        shine: {
          "0%": { transform: "translateX(-150%) skewX(-20deg)" },
          "60%, 100%": { transform: "translateX(250%) skewX(-20deg)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 24px rgba(110,201,190,0.35)" },
          "50%": { boxShadow: "0 0 44px rgba(110,201,190,0.7)" },
        },
        // Slow cinematic drift for the hero photograph.
        kenburns: {
          "0%": { transform: "scale(1.12) translateX(1.5%)" },
          "100%": { transform: "scale(1) translateX(0)" },
        },
        "hero-in": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        shine: "shine 3s ease-in-out infinite",
        glow: "glow 2.4s ease-in-out infinite",
        kenburns: "kenburns 22s ease-in-out infinite alternate",
        "hero-in": "hero-in 800ms cubic-bezier(0.2,0.6,0.2,1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;

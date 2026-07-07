import type { Config } from "tailwindcss";

/**
 * makkook.ai design tokens — mirrored verbatim from the IQ & EQ app so the two
 * assessments are visually indistinguishable to a candidate (Big Five spec §7).
 * Brand primary is the logo orange (#DC5B2A). Traffic-light semantics use
 * green/amber/red kept deliberately distinct from brand orange so the validity
 * signal is never confused with brand chrome.
 */
const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#DC5B2A",
          50: "#FDF3EE",
          100: "#FADFD1",
          200: "#F4BCA1",
          300: "#EE9871",
          400: "#E77A4B",
          500: "#DC5B2A",
          600: "#B8481F",
          700: "#8F3818",
          800: "#652811",
          900: "#3C180A",
        },
        // Validity / role-fit traffic light — chosen away from brand orange.
        fit: {
          green: "#1F9D57",
          amber: "#E0A800",
          red: "#D0342C",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        dyslexic: ["var(--font-dyslexic)", "Comic Sans MS", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

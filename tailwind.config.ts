import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poster: ["var(--font-anton)", "var(--font-barlow-condensed)", "sans-serif"],
        display: ["var(--font-barlow-condensed)", "var(--font-anton)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "var(--color-bg)",
        "bg-elevated": "var(--color-bg-elevated)",
        surface: "var(--color-surface)",
        "surface-alt": "var(--color-surface-alt)",
        ink: "var(--color-text)",
        "ink-muted": "var(--color-text-muted)",
        "ink-soft": "var(--color-text-soft)",
        accent: "var(--color-accent)",
        "accent-hover": "var(--color-accent-hover)",
        wine: "var(--color-wine)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        medium: "var(--shadow-medium)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

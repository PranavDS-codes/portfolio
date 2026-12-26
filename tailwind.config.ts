import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        night: "rgb(var(--ink-rgb) / <alpha-value>)",
        panel: "var(--bg-secondary)",
        line: "var(--border-line)",
        slateSoft: "var(--text-secondary)",
        teal: "rgb(var(--color-teal) / <alpha-value>)",
        violet: "rgb(var(--color-violet) / <alpha-value>)",
        amber: "rgb(var(--color-amber) / <alpha-value>)",
        slate: {
          50: "var(--text-primary)",
          100: "var(--text-primary)",
          200: "var(--text-primary)",
          300: "var(--text-secondary)",
          400: "var(--text-muted)",
          500: "var(--text-light-muted)",
          600: "var(--text-border-muted)",
          700: "var(--text-border-muted)",
        },
        white: "rgb(var(--color-white-raw) / <alpha-value>)",
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Text", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

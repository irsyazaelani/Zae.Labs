// CommonJS on purpose: Node keeps an ES module config in memory, so a running
// dev server would never see a new colour.
const tailwindcssAnimate = require("tailwindcss-animate")

// The usual zinc greys, unless an area sets its own --zinc-* (the chat does, see index.css).
const ZINC = {
  50: "250 250 250", 100: "244 244 245", 200: "228 228 231", 300: "212 212 216", 400: "161 161 170", 500: "113 113 122",
  600: "82 82 91", 700: "63 63 70", 800: "39 39 42", 900: "24 24 27", 950: "9 9 11",
}
const zinc = Object.fromEntries(
  Object.entries(ZINC).map(([step, rgb]) => [step, `rgb(var(--zinc-${step}, ${rgb}) / <alpha-value>)`])
)

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        song: "rgb(var(--accent-rgb) / <alpha-value>)",
        zinc,
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        lumesec: {
          DEFAULT: "var(--lumesec)",
          foreground: "var(--lumesec-foreground)",
          soft: "var(--lumesec-soft)",
          shine: "var(--lumesec-shine)",
          glint: "var(--lumesec-glint)",
          success: "var(--lumesec-success)",
          warning: "var(--lumesec-warning)",
          info: "var(--lumesec-info)",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      spacing: {
        "4.5": "1.125rem",
        "15": "3.75rem",
        "22": "5.5rem",
        "22.5": "5.625rem",
        "32.5": "8.125rem",
        "68": "17rem",
        "76": "19rem",
      },
      opacity: {
        "8": "0.08",
        "24": "0.24",
        "48": "0.48",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "2px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        foreground: "#FAFAFA",
        card: "#121218",
        cardForeground: "#FAFAFA",
        primary: "#A855F7",
        secondary: "#06B6D4",
        destructive: "#EF4444",
        warning: "#F59E0B",
        success: "#22C55E",
        muted: "#1E1E2E",
        accent: "#2A2A3E",
        border: "#2A2A3E",
        team: {
          purple: "#A855F7",
          red: "#EF4444",
          blue: "#06B6D4",
          fraud: "#F97316",
          compliance: "#22C55E",
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
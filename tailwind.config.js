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
        },
        terminal: {
          DEFAULT: '#22C55E',
          glow: '#4ADE80',
          dim: '#166534'
        },
        neon: {
          purple: '#A855F7',
          cyan: '#06B6D4',
          orange: '#F97316'
        },
        surface: {
          elevated: '#1A1A25',
          overlay: '#121218'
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
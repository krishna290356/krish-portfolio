import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#030712",
          surface: "#08111f",
          hover: "#0d1b2f",
          primary: "#2563eb",
          primaryHover: "#3b82f6",
          accent: "#22d3ee",
          text: "#f8fafc",
          muted: "#94a3b8"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        cinema: "0 24px 70px rgba(1, 10, 28, 0.62)",
        glow: "0 0 34px rgba(37, 99, 235, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;

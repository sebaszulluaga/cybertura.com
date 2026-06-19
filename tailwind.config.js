/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        foreground: "#F8FAFC",
        primary: {
          DEFAULT: "#0284C7",
          foreground: "#FFFFFF",
          hover: "#0369A1",
        },
        card: {
          DEFAULT: "#0B1220",
          foreground: "#F8FAFC",
          muted: "#111827",
        },
        text: {
          DEFAULT: "#F8FAFC",
          muted: "#CBD5E1",
          subtle: "#94A3B8",
        },
        muted: {
          DEFAULT: "#111827",
          foreground: "#CBD5E1",
        },
        destructive: {
          DEFAULT: "#DC2626",
          foreground: "#FFFFFF",
        },
        border: "#243047",
        accent: "#38BDF8",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(56, 189, 248, 0.12), 0 24px 80px rgba(2, 132, 199, 0.18)",
        card: "0 24px 80px rgba(0, 0, 0, 0.28)",
      },
    },
  },
  plugins: [],
};

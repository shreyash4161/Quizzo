module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#0891B2", // Cyan-600
          foreground: "#FFFFFF",
          hover: "#0E7490", // Cyan-700
        },
        secondary: {
          DEFAULT: "#0D9488", // Teal-600
          foreground: "#FFFFFF",
          hover: "#0F766E", // Teal-700
        },
        accent: {
          DEFAULT: "#14B8A6", // Teal-500
          foreground: "#FFFFFF",
          hover: "#0D9488", // Teal-600
        },
        destructive: {
          DEFAULT: "#EF4444", // Red-500
          foreground: "#FFFFFF",
          hover: "#DC2626", // Red-600
        },
        muted: {
          DEFAULT: "#F3F4F6", // Gray-100
          foreground: "#6B7280", // Gray-500
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#111827", // Gray-900
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#111827", // Gray-900
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        handwriting: ["var(--font-caveat)"],
      },
      boxShadow: {
        header: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}


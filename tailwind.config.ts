import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [

    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF6B2C",
          "orange-light": "#FF8C5A",
          "orange-dark": "#D94E14",
          dark: "#1A1F2E",
          slate: "#2D3448",
          "slate-light": "#3D4561",
          muted: "#6B7280",
          green: "#22C55E",
          "green-dark": "#16A34A",
          red: "#EF4444",
          amber: "#F59E0B",
          white: "#FFFFFF",
          "off-white": "#F8F9FA",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#FF6B2C",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#2D3448",
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#2D3448",
          foreground: "#9CA3AF",
        },
        accent: {
          DEFAULT: "#3D4561",
          foreground: "#FFFFFF",
        },
        popover: {
          DEFAULT: "#1A1F2E",
          foreground: "#F8F9FA",
        },
        card: {
          DEFAULT: "#2D3448",
          foreground: "#F8F9FA",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.4s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, #1A1F2E 0%, #2D3448 50%, #1A1F2E 100%)",
        "orange-gradient":
          "linear-gradient(135deg, #FF6B2C 0%, #D94E14 100%)",
        "card-gradient":
          "linear-gradient(135deg, #2D3448 0%, #3D4561 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

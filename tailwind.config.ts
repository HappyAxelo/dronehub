import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        deepblue: {
          DEFAULT: "#003B8E",
          50: "#e6effb",
          100: "#c0d6f4",
          200: "#8fb4e9",
          300: "#5e91de",
          400: "#3a76d6",
          500: "#1E88E5", // sky accent
          600: "#0a5cc4",
          700: "#003B8E", // primary deep blue
          800: "#002c6b",
          900: "#001d47",
          950: "#00122e",
        },
        navy: {
          DEFAULT: "#050a1a",
          soft: "#0a1228",
          deep: "#02040c",
        },
        sky: {
          glow: "#1E88E5",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "blue-navy": "linear-gradient(135deg, #003B8E 0%, #001d47 100%)",
        "white-blue": "linear-gradient(135deg, #ffffff 0%, #e6effb 100%)",
        "glow-radial":
          "radial-gradient(circle at 50% 0%, rgba(30,136,229,0.35) 0%, rgba(30,136,229,0) 60%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(30,136,229,0.55)",
        "glow-lg": "0 0 80px -12px rgba(30,136,229,0.5)",
        card: "0 20px 60px -20px rgba(0,29,71,0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0E1A",
        navy: {
          DEFAULT: "#0B2545",
          50: "#EEF2F9",
          100: "#D6E0F0",
          400: "#1A3A6B",
          600: "#0B2545",
          800: "#081A32",
          900: "#05111F",
        },
        blue: {
          DEFAULT: "#1E4FD9",
          50: "#EBF0FE",
          100: "#D2DFFC",
          400: "#3D64E0",
          600: "#1E4FD9",
          700: "#173CAA",
        },
        yellow: {
          DEFAULT: "#FFC93C",
          50: "#FFF9E8",
          100: "#FFF0C2",
          400: "#FFD866",
          600: "#FFC93C",
          700: "#E8A916",
        },
        paper: "#F7F9FC",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(11,37,69,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,37,69,0.04) 1px, transparent 1px)",
        "radial-navy":
          "radial-gradient(ellipse at top, rgba(30,79,217,0.12), transparent 60%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,14,26,0.04), 0 8px 24px -8px rgba(11,37,69,0.12)",
        "card-hover": "0 4px 8px rgba(10,14,26,0.06), 0 16px 40px -12px rgba(30,79,217,0.25)",
        glow: "0 0 0 1px rgba(255,201,60,0.4), 0 8px 30px -8px rgba(255,201,60,0.35)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;

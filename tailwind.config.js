module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050508",
        void: "#030305",
        surface: "#0c0c14",
        "surface-raised": "#12111f",
        "surface-card": "#0f0e1a",
        accent: {
          purple: "#9333ea",
          "purple-light": "#c084fc",
          "purple-dark": "#581c87",
          neon: "#a855f7",
          glow: "#d8b4fe",
          magma: "#f97316",
          earth: "#22c55e",
        },
        cyber: {
          lime: "#84cc16",
          cyan: "#06b6d4",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        display: ["var(--font-display)", "Cinzel", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "purple-glow": "0 0 25px -5px rgba(168, 85, 247, 0.4)",
        "purple-glow-lg": "0 0 50px -10px rgba(168, 85, 247, 0.5)",
        "purple-glow-intense": "0 0 80px 10px rgba(147, 51, 234, 0.4)",
        "card-3d": "0 25px 50px -12px rgba(0, 0, 0, 0.85), 0 0 30px -5px rgba(147, 51, 234, 0.15)",
        "magma-glow": "0 0 35px -5px rgba(249, 115, 22, 0.4)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 2s infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: 0.6, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.05)" },
        }
      },
      backdropBlur: {
        xs: "2px",
      }
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        shell: "#1B2340",
        "shell-deep": "#12172B",
        card: "#FBF7F0",
        "card-dim": "#F1EBDD",
        accent: "#F2A93B",
        "accent-deep": "#D98F1F",
        teal: "#2FA6A6",
        ink: "#1B2340",
        "ink-soft": "#565B7C",
        good: "#3C9A5F",
        bad: "#C1503D",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        stitchmove: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "60px 0" },
        },
      },
      animation: {
        rise: "rise .6s ease-out both",
        stitch: "stitchmove 3s linear infinite",
      },
    },
  },
  plugins: [],
}


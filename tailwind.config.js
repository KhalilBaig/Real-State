/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1B2D",
          soft: "#16273D",
          100: "#1C2E45",
        },
        stone: {
          DEFAULT: "#F1ECE2",
          dark: "#E7DFCF",
          100: "#FAF7F1",
        },
        charcoal: "#24211D",
        brass: {
          DEFAULT: "#A9814F",
          light: "#C9A874",
          dark: "#8A6739",
        },
        pine: {
          DEFAULT: "#1E3A32",
          light: "#2C4F45",
        },
        line: "rgba(15,27,45,0.12)",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        ticket: "0 20px 60px -15px rgba(15,27,45,0.35)",
        card: "0 12px 40px -12px rgba(15,27,45,0.18)",
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
}

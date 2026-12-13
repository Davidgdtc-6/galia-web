/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        chocolate: "#672715",
        cream: "#F5E3C7",
        ivory: "#FAFAF7",
        espresso: "#35180F",
        sand: "#E8D5B9",
        sage: "#C7D4C0",
        wine: "#6C2230",
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
        mono: ["Source Code Pro", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        "4xl": "2.5rem",
        "5xl": "3rem",
      },
      boxShadow: {
        soft: "0 24px 70px -28px rgba(53, 24, 15, 0.28)",
        lift: "0 32px 80px -30px rgba(53, 24, 15, 0.38)",
        pill: "0 8px 30px -10px rgba(53, 24, 15, 0.18)",
      },
      transitionTimingFunction: {
        galia: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      opacity: {
        6: "0.06",
        8: "0.08",
        12: "0.12",
        15: "0.15",
        14: "0.14",
        18: "0.18",
        22: "0.22",
        28: "0.28",
        32: "0.32",
        35: "0.35",
        38: "0.38",
        42: "0.42",
        45: "0.45",
        48: "0.48",
        52: "0.52",
        55: "0.55",
        58: "0.58",
        62: "0.62",
        65: "0.65",
        68: "0.68",
        72: "0.72",
        78: "0.78",
        82: "0.82",
        85: "0.85",
        88: "0.88",
        92: "0.92",
        96: "0.96",
      },
      keyframes: {
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "soft-float": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        "menu-in": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 34s linear infinite",
        marquee: "marquee 38s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
        "soft-float": "soft-float 9s ease-in-out infinite",
        "menu-in": "menu-in 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
      },
    },
  },
  plugins: [],
};

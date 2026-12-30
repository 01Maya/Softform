import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFCF7",
        ink: "#1F1E22",
        lilac: "#B5B3E0",
        blush: "#FDDCF5",
        rose: "#D98BC6",
      },
      fontSize: {
        hero: ["clamp(3rem, 13vw, 8.5rem)", { lineHeight: "1", letterSpacing: "-0.05em" }],
        title: ["clamp(2rem, 5.2vw, 3.6rem)", { lineHeight: "1.02", letterSpacing: "-0.045em" }],
      },
      fontFamily: { sans: ["var(--font-manrope)", "sans-serif"] },
    },
  },
};

export default config;

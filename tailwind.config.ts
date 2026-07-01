import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0F0B1E",
        dusk: "#1B1530",
        duskline: "#2A2247",
        cream: "#FBF7EF",
        coral: "#FF5D73",
        gold: "#E8B86D",
        teal: "#3FD8C2",
        muted: "#B9AFD1",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        thai: ["var(--font-thai)"],
        voice: ["var(--font-voice)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "constellation": "radial-gradient(circle at 20% 20%, rgba(232,184,109,0.12), transparent 40%), radial-gradient(circle at 80% 0%, rgba(63,216,194,0.10), transparent 35%), radial-gradient(circle at 50% 100%, rgba(255,93,115,0.10), transparent 45%)",
      },
    },
  },
  plugins: [],
};
export default config;

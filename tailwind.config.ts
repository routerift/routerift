import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05080d",
        panel: "#0b121c",
        line: "#142235",
        glow: "#22c8ff",
        deep: "#0a7bd6",
      },
      boxShadow: { glow: "0 0 30px rgba(34,200,255,.25)" },
    },
  },
  plugins: [],
};
export default config;

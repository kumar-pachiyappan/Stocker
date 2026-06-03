import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0e14",
        panel: "#111722",
        panel2: "#161e2b",
        edge: "#1f2937",
        ink: "#e6edf3",
        sub: "#8b98a9",
        up: "#16c784",
        down: "#ea3943",
        accent: "#4c8dff",
        gold: "#f0b90b",
      },
      fontFamily: { mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"] },
    },
  },
  plugins: [],
};
export default config;

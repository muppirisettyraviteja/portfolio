import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f7f5f0",
        fg: "#24231f",
        muted: "#77736b",
        line: "#dedbd3",
        accent: "#b85e43",
        panel: "#fffefa",
        "soft-accent": "#ead0c5",
      },
    },
  },
  plugins: [],
};
export default config;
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
        bg: "#080d0c",
        fg: "#e8efec",
        muted: "#91a29c",
        line: "#263632",
        "tag-bg": "#14201c",
        accent: "#65e6b4",
        panel: "#101917",
      },
    },
  },
  plugins: [],
};
export default config;

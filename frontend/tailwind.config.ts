import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        harvest: {
          bg:      "#f8fafc",
          card:    "#ffffff",
          accent:  "#f0fdf4",
          border:  "#bbf7d0",
          primary: "#16a34a",
          dark:    "#15803d",
          muted:   "#64748b",
          gold:    "#d97706",
          badge:   "#dcfce7",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)",
        green: "0 4px 14px 0 rgba(22, 163, 74, 0.15)",
      },
    },
  },
  plugins: [],
};
export default config;

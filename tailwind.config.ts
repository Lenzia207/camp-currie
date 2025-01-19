import type { Config } from "tailwindcss";
import { theme } from './src/config/theme';

export default { 
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: theme.color.primary,
        black: theme.color.black,
        white: theme.color.white,
      },
      fontFamily: {
        italiana: ["var(--font-italiana)"],
        nunito:  ["var(--font-nunito)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
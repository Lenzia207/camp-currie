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
        yellow: theme.color.yellow,
        beige: theme.color.beige,
      },
      fontFamily: {
        anton: ["var(--font-anton)"],
        annie: ["var(--font-annie)"],
        roboto: ["var(--font-roboto)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
import type { Config } from "tailwindcss";
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { primary: "#092d55", energy: "#3e941a", solar: "#ff8500" },
      fontFamily: { display: ["Plus Jakarta Sans Variable", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;

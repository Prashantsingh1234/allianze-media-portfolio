import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Fraunces", "Georgia", "Times New Roman", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
} satisfies Config;

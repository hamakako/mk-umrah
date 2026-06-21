import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#170C79",
          teal: "#8ACBD0",
          cream: "#EFE3CA",
          ink: "#17152A",
          mist: "#F9F6EE"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 12, 121, 0.10)"
      },
      fontFamily: {
        sans: [
          "var(--font-unisirwan-noor)",
          "Tahoma",
          "Arial",
          "Noto Sans Arabic",
          "Noto Sans",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;

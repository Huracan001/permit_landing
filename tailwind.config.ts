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
        dark: {
          DEFAULT: "#0b0e14",
          50: "#1a1d24",
          100: "#0b0e14",
        },
        copper: {
          DEFAULT: "#b87333",
          50: "#d4a574",
          100: "#b87333",
          200: "#9d5a1f",
        },
        bronze: {
          DEFAULT: "#cd7f32",
          50: "#e6a366",
          100: "#cd7f32",
          200: "#b3661f",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

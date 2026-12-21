/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfdf7",
          100: "#d1faec",
          200: "#a7f3d9",
          300: "#6ee7c0",
          400: "#34d3a1",
          500: "#10b986",
          600: "#059671",
          700: "#04785c",
          800: "#065f4a",
          900: "#064e3d",
        },
        ink: {
          500: "#5f6f68",
          700: "#254036",
          900: "#0f231c",
        },
        accent: "#d4f25a",
        surface: "#f5f3ec",
        line: "#e4e0d4",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 35, 28, 0.04), 0 12px 32px -16px rgba(15, 35, 28, 0.18)",
      },
    },
  },
  plugins: [],
}

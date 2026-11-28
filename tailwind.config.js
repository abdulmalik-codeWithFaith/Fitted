/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        page: "#F3F5F9",
        paper: "#FFFFFF",
        ink: "#16213E",
        pen: "#2B4EFF",
        highlighter: "#FFE347",
        slip: "#E4EAFB",
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Newsreader", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
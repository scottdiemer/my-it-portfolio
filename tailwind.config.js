/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./_journal/**/*.md",
    "./_insights/**/*.md",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#203C35",
        sage: "#42634E",
        cream: "#F1EFE7",
        charcoal: "#292D30",
        gold: "#C5A46D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

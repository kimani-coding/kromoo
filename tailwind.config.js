/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07070b",
        panel: "#090910",
        accent: "#4f7fff",
        "accent-dark": "#3d6bf0",
      },
    },
  },
  plugins: [],
};

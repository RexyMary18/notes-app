/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1F2933",
        paper: "#FBF9F6",
        accent: "#4C6EF5",
        pin: "#F5A623",
      },
    },
  },
  plugins: [],
};

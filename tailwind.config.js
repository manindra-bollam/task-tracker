/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0052CC",
        secondary: "#F87462",
        success: "#36B37E",
        warning: "#FFAB00",
        danger: "#DE350B",
        neutral: "#626F86",
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [],
};

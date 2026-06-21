/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neumorphic: {
          bg: "#e0e5ec",
          bgDark: "#1e222b",
        },
      },
      boxShadow: {
        "neu-flat": "9px 9px 16px #bcbfc5, -9px -9px 16px #ffffff",
        "neu-pressed":
          "inset 9px 9px 16px #bcbfc5, inset -9px -9px 16px #ffffff",
        "neu-dark-flat": "6px 6px 12px #15181f, -6px -6px 12px #272c37",
        "neu-dark-pressed":
          "inset 6px 6px 12px #15181f, inset -6px -6px 12px #272c37",
      },
    },
  },
  plugins: [],
};

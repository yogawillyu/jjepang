/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        light: {
          bg: "#f8fafc",
          card: "#ffffff",
          text: "#1e293b",
        },
        dark: {
          bg: "#0f172a",
          card: "#1e293b",
          text: "#f8fafc",
        },
        primary: {
          DEFAULT: "#6366F1", // indigo-500
          dark: "#4F46E5", // indigo-600
          light: "#818CF8", // indigo-400
        },
        accent: {
          pink: "#EC4899",
          blue: "#3B82F6",
        },
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0, 0, 0, 0.08)",
        glow: "0 0 20px rgba(99, 102, 241, 0.25)",
      },
    },
  },
  plugins: [],
};

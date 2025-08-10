/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f7fafd", // Very light periwinkle
          100: "#e5f0fa",
          200: "#d1e4f7",
          300: "#b0d2ee",
          400: "#7aaaeb", // Soft blue-violet
          500: "#6778ef", // Modern blend (blue/violet)
          600: "#525ce4", // Purple-leaning blue
          700: "#453ca4", // Indigo-sea blend
          800: "#22274a", // Deep indigo/navy
          900: "#171b37", // Night navy
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

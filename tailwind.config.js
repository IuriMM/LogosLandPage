export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#7fee64",
          light: "#c8f9b6",
          dark: "#000000",
        },
      },
      fontFamily: {
        publica: ['"Publica Sans"', "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

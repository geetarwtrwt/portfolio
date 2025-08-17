/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blackBg: '#111111',
        mainColor: '#914bf1',
        hoverColor: "#7231cb",
        darkGray: "#272829",
        grayColor: '#252525',
        white6: 'rgba(255, 255, 255, 0.6)',
        white9:'rgba(255, 255, 255, 0.09)',
        black5: 'rgba(0, 0, 0, .5)',
      },
      fontFamily: {
        Raleway: ["Raleway", 'sans-serif'],
      },
      screens: {
        "mobile":'320px',
        "xs": "480px",
        "sm": "640px",
        "md": "768px",
        "lg": "1024px",
        "xl": "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
}
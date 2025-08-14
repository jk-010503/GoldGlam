
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./client/public/index.html","./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#d4af37",
        coal: "#0a0a0a",
        ivory: "#fffdf6"
      },
      boxShadow: {
        glow: "0 8px 30px rgba(212,175,55,0.25)"
      },
      backgroundImage: {
        'hero-texture': "radial-gradient(1000px 400px at 100% 0%, rgba(212,175,55,0.15), transparent), radial-gradient(800px 300px at 0% 100%, rgba(0,0,0,0.15), transparent)"
      }
    },
    container: {
      center: true,
      padding: "1rem"
    }
  },
  plugins: []
}

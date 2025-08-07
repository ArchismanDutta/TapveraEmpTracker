// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F0F0F',      // Dark base background
        surface: '#1A1A1A',         // Cards, containers
        border: '#2E2E2E',          // Inputs, lines, outlines
        textMain: '#FFFFFF',        // Primary text
        textMuted: '#CCCCCC',       // Secondary text

        // Accent Colors (Orange-Yellow Gradient)
        primary: '#FF9900',         // Orange (gradient start)
        secondary: '#FFC300',       // Yellow (gradient end)

        // Additional shades (optional)
        orangeDark: '#CC7A00',
        yellowSoft: '#FFD966',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],  // Clean UI font
      },
      boxShadow: {
        glow: '0 0 10px rgba(255, 153, 0, 0.5)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        exo: {
          bg: '#0f1115',
          panel: '#15181d',
          border: '#2a2d35',
          cyan: '#00ffcc',
          text: '#e2e8f0',
          muted: '#94a3b8'
        }
      },
      backgroundImage: {
        'metal': 'linear-gradient(to bottom, #1e2128, #0f1115)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0f0f1e',
        'dark-card': '#1a1a2e',
        'blue-accent': '#3b82f6',
        'purple-accent': '#8b5cf6',
        'purple-dark': '#6d28d9',
      },
    },
  },
  plugins: [],
}

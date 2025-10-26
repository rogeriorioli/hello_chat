/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        halloween: {
          orange: '#FF6B35',
          dark: '#1A1A1A',
          purple: '#8B5CF6',
          green: '#10B981',
          black: '#000000',
        },
      },
    },
  },
  plugins: [],
}


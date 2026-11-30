/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{html,js,vue}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        canvas: '#090a10',
        ink: '#f5f3ef',
        champagne: '#e2c38b',
        sand: '#d4c3a1',
        muted: '#9ea3b2',
      },
    },
  },
  plugins: [],
}

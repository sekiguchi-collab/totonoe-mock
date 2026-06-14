/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // デザイントークン：TOTONOEカラーパレット
        brand: {
          50:  '#f0f7f4',
          100: '#daeee6',
          200: '#b7ddce',
          300: '#88c5ae',
          400: '#57a78a',
          500: '#368a6e',
          600: '#276f58',
          700: '#215948',
          800: '#1d473a',
          900: '#1a3c31',
        },
        // ステータスカラー（淡め・支援的）
        status: {
          green:  '#d1fae5', // green-100
          greenText: '#065f46',
          yellow: '#fef9c3', // yellow-100
          yellowText: '#854d0e',
          red:    '#fee2e2', // red-100
          redText: '#991b1b',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans JP"',
          'Hiragino Kaku Gothic ProN',
          'Meiryo',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}

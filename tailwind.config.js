/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Đảm bảo bao gồm các file React
  ],
  theme: {
    extend: {
      colors: {
        'custom-red': '#af4448', // Thêm màu tùy chỉnh cho tiêu đề
      },
    },
  },
  plugins: [],
}
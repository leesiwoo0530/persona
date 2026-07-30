/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        care: {
          blue: '#2563eb',
          sky: '#dbeafe',
          line: '#dbe7f3',
          ink: '#0f172a',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(37, 99, 235, 0.10)',
      },
    },
  },
  plugins: [],
};


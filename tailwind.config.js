/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#FDFAF4',
          100: '#F9F3E4',
          200: '#F5F0E8',
          300: '#EDE5D0',
          400: '#DDD0B8',
        },
        brand: {
          orange: '#F97316',
          'orange-light': '#FED7AA',
        },
      },
      fontFamily: {
        korean: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
}


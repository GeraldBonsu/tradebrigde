/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        terra: {
          50: '#FEF3EE',
          100: '#FDE3D4',
          200: '#FCC7A9',
          300: '#F9A07C',
          400: '#F57450',
          500: '#C1440E',
          600: '#A03008',
          700: '#7A2106',
          800: '#541606',
          900: '#2E0B03',
        },
        gold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#E8A020',
          600: '#C87D10',
          700: '#9A5E0A',
          800: '#6B4007',
          900: '#3D2304',
        },
        forest: {
          50: '#EDFBF2',
          100: '#D1F5DE',
          200: '#A3EBBD',
          500: '#22C55E',
          600: '#1A5C2A',
          700: '#14481F',
          800: '#0E3315',
        },
        sand: {
          50: '#FDF9F3',
          100: '#F9F0E6',
          200: '#F0E2CC',
          300: '#E5CEB3',
          400: '#D4B592',
          500: '#C09A70',
        },
        ink: {
          DEFAULT: '#1C1208',
          soft: '#3D2B18',
          muted: '#7A6352',
          light: '#B09A8A',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(28,18,8,0.06), 0 1px 2px rgba(28,18,8,0.04)',
        'card-hover': '0 8px 24px rgba(28,18,8,0.10), 0 2px 6px rgba(28,18,8,0.06)',
        btn: '0 2px 12px rgba(193,68,14,0.28)',
        'btn-gold': '0 2px 12px rgba(232,160,32,0.30)',
        bottom: '0 -2px 12px rgba(28,18,8,0.06)',
      },
    },
  },
  plugins: [],
}

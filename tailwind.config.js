/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0F4F4A',
          dark: '#0A3833',
          deeper: '#072925',
          soft: '#E4EEEC',
          line: '#CFE0DD',
        },
        amber: {
          DEFAULT: '#E8A33D',
          dark: '#C9832A',
          soft: '#FBEFD7',
          ink: '#5E4209',
        },
        canvas: '#ECE6D8',
        cream: '#F5F0E6',
        'cream-hi': '#FAF6EE',
        ink: {
          DEFAULT: '#16201E',
          2: '#46524F',
          3: '#7B8682',
        },
        success: {
          DEFAULT: '#1F8A5B',
          soft: '#E3F2EA',
        },
        danger: {
          DEFAULT: '#C4453B',
          soft: '#F8E5E2',
        },
        line: '#E7E0D2',
        paper: '#FFFFFF',
      },
      fontFamily: {
        display: ['Geist', 'sans-serif'],
        sans: ['Geist', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,32,30,0.04)',
        'card-hover': '0 6px 20px rgba(15,79,74,0.10)',
        btn: '0 1px 0 #0A3833',
        'btn-amber': '0 1px 0 #C9832A',
        bottom: '0 -8px 20px -12px rgba(16,32,30,0.12)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd3ff',
          300: '#8fb5ff',
          400: '#5b8def',
          500: '#3466db',
          600: '#254bc4',
          700: '#1f3aa0',
          800: '#1f3384',
          900: '#1e2f6e',
          950: '#141d42',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(20, 29, 66, 0.06), 0 1px 2px rgba(20, 29, 66, 0.04)',
        card: '0 4px 16px rgba(20, 29, 66, 0.08), 0 1px 3px rgba(20, 29, 66, 0.06)',
        popover: '0 12px 32px rgba(20, 29, 66, 0.14), 0 2px 6px rgba(20, 29, 66, 0.08)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
}

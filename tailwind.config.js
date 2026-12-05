/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#14392A',
        secondary: '#24744D',
        accent: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
        },
        surface: '#F5F8F2',
        navy: {
          900: '#0C261C',
          DEFAULT: '#14392A',
          700: '#28543E',
          800: '#1D4734',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(7, 27, 61, 0.08)',
        'card-hover': '0 12px 32px rgba(7, 27, 61, 0.16)',
      },
      maxWidth: {
        '8xl': '1440px',
      },
    },
  },
  plugins: [],
};

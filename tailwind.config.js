/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: {
            50: '#FBF8F5',
            100: '#F4ECE4',
            200: '#E6D5C4',
            300: '#D5BAA0',
            400: '#AD825D',
            500: '#3D2314',
            600: '#331D10',
            700: '#2A170C',
            800: '#201108',
            900: '#140A04',
          },
          cream: {
            50: '#FDFBF7',
            100: '#F8F4EC',
            200: '#EFE5D5',
            300: '#E3D2BA',
            400: '#D5BC9C',
            500: '#C5A47C',
          },
          gold: {
            300: '#EAD07D',
            400: '#DFBD4F',
            500: '#C59B27',
            600: '#AA821C',
            700: '#8A6812',
          },
          orange: {
            400: '#F38C52',
            500: '#E86D2A',
            600: '#CF591B',
            700: '#AB4410',
          },
          green: {
            500: '#2E7D32',
            600: '#236926',
            700: '#1E5631',
          },
          blue: {
            800: '#1C3D5A',
            900: '#102A43',
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Amiri', 'Traditional Arabic', 'Playfair Display', 'serif'],
        quran: ['Amiri', 'Scheherazade New', 'Traditional Arabic', 'serif'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px -2px rgba(61, 35, 20, 0.08)',
        'warm-md': '0 8px 24px -4px rgba(61, 35, 20, 0.12)',
        'warm-lg': '0 16px 32px -6px rgba(61, 35, 20, 0.16)',
        'gold-glow': '0 0 20px rgba(197, 155, 39, 0.35)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep Qur'anic green — the primary brand colour
        ink: {
          50: '#F1F6F4',
          100: '#DCE8E4',
          200: '#B9D1CA',
          300: '#8DB2A7',
          400: '#5B8A7C',
          500: '#356B5C',
          600: '#1F5444',
          700: '#143F32',
          800: '#0D3026',
          900: '#08241D',
          950: '#051A15',
        },
        // Warm ivory surfaces
        paper: {
          50: '#FCFBF8',
          100: '#F7F4EC',
          200: '#EEE9DB',
          300: '#E0D9C5',
        },
        // Restrained gold accent (carried over from the logo)
        gold: {
          200: '#F0DFA8',
          300: '#E6CC7C',
          400: '#D4B05A',
          500: '#B8892B',
          600: '#96701F',
          700: '#755718',
        },
        // Matches the gold background of the supplied logo artwork exactly
        plaque: '#E4C67D',
        fg: {
          DEFAULT: '#18271F',
          muted: '#4F5F58',
        },
        whatsapp: {
          DEFAULT: '#0B7D41',
          dark: '#086634',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Newsreader Variable"', 'Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        arabic: ['"Amiri Quran"', '"Traditional Arabic"', 'serif'],
      },
      fontSize: {
        // Fluid display sizes for headings
        'display-xl': ['clamp(2rem, 1.3rem + 3vw, 3.6rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(1.85rem, 1.3rem + 2.6vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(8,36,29,.04), 0 8px 24px -10px rgba(8,36,29,.12)',
        lift: '0 2px 6px rgba(8,36,29,.06), 0 24px 52px -18px rgba(8,36,29,.26)',
        gold: '0 8px 30px -10px rgba(184,137,43,.4)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'marquee-left': {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-right': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .5s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fade-in .25s ease-out both',
        'pop-in': 'pop-in .28s cubic-bezier(.2,.7,.2,1) both',
        'marquee-left': 'marquee-left 48s linear infinite',
        'marquee-right': 'marquee-right 54s linear infinite',
      },
    },
  },
  plugins: [],
};

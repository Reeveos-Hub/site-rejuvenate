/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest': '#1A2E1A',
        'forest-light': '#243824',
        'cream': '#F5F0E8',
        'cream-dark': '#EDE6D8',
        'rose-gold': '#C4A882',
        'rose-gold-light': '#D4BC9A',
        'blush': '#F0D9D0',
        'ink': '#1A1A1A',
        'mist': '#F8F5F0',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', 'Inter', 'sans-serif'],
        script: ['var(--font-dancing)', 'cursive'],
      },
      borderRadius: {
        'oval': '50%',
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.7s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

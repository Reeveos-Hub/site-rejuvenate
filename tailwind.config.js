/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core palette
        forest:       '#1C2E1C',
        'forest-light': '#2A3E2A',
        cream:        '#F5F0E8',
        'cream-dark': '#EDE6D8',
        'rose-gold':  '#C4A882',
        'rose-gold-light': '#D4B892',
        blush:        '#F0D9D0',
        mist:         '#EAE8E4',
        // Aliases used in components
        'forest/60':  'rgba(28,46,28,0.6)',
        'forest/50':  'rgba(28,46,28,0.5)',
        'forest/40':  'rgba(28,46,28,0.4)',
        'forest/30':  'rgba(28,46,28,0.3)',
        'forest/20':  'rgba(28,46,28,0.2)',
        'forest/10':  'rgba(28,46,28,0.1)',
        'forest/8':   'rgba(28,46,28,0.08)',
      },
      fontFamily: {
        serif:  ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:   ['DM Sans', 'system-ui', 'sans-serif'],
        script: ['Dancing Script', 'cursive'],
      },
    },
  },
  plugins: [],
}

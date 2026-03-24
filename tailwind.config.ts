import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C9A84C',
        'primary-light': '#E8D08A',
        'primary-dark': '#A8882C',
        cream: '#F5F0E6',
        dark: '#0f0f0d',
        'dark-2': '#1c1c1a',
        'warm-white': '#FAFAF8',
        muted: '#7a7a72',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Georgia', 'serif'],
        jost: ['var(--font-jost)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config

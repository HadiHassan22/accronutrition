import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F0',
        sand: '#F3ECE2',
        sage: {
          50: '#f4f7f2',
          100: '#e6ece2',
          200: '#cddac6',
          300: '#a9c19d',
          400: '#82a572',
          500: '#638a52',
          600: '#4d6f3e',
          700: '#3d5832',
          800: '#33472a',
          900: '#2b3b24',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

export default config

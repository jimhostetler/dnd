import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#f4e8d0',
        'parchment-dark': '#e8d7b5',
        medieval: '#8b4513',
        'medieval-dark': '#654321',
      },
    },
  },
  plugins: [],
}
export default config

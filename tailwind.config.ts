import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './componentes/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        destaque: '#4F46E5',
        destaqueEscuro: '#4338CA',
      },
      fontFamily: {
        sans: ['var(--fonte-corpo)'],
        titulo: ['var(--fonte-titulo)'],
      },
    },
  },
  plugins: [],
}

export default config

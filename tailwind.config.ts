import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './componentes/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        destaque: '#4F46E5',
        destaqueEscuro: '#4338CA',
        fundoEscuro: '#0b0b14',
        fundoEscuroAlt: '#0f1029',
        noRoxo: '#8b5cf6',
        noCiano: '#22d3ee',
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

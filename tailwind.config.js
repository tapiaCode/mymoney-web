/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#06110E',
          surface: '#0C1C17',
          elevated: '#122620',
          border: '#1D382F',
        },
        emerald: {
          brand: '#0B5D4B',
          mint: '#34D399',
          soft: '#E1F0EA',
        },
        coin: {
          DEFAULT: '#F2B33D',
          dark: '#C48412',
          soft: '#FCF1D6',
        },
        alabaster: {
          DEFAULT: '#F4F6F5',
          surface: '#FFFFFF',
          sunken: '#ECF1EF',
          line: '#DAE1DE',
          ink: '#0F1C18',
          muted: '#586862',
        },
      },
    },
  },
  plugins: [],
}

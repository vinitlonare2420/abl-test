/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        forest: {
          50: '#EAF2EE',
          100: '#CFE3D8',
          400: '#2F7A56',
          500: '#1F6B45',
          600: '#175539',
          700: '#0F3D2E',
          900: '#0A2A20',
        },
        grain: {
          50: '#FBF7EC',
          100: '#F3E9CB',
          400: '#C99A3E',
          500: '#B7852E',
          600: '#96691F',
        },
        panel: '#F6F7F4',
        line: '#E3E6E1',
        ink: {
          900: '#1B221D',
          700: '#3A4640',
          500: '#5B6660',
          400: '#7C877F',
        },
        positive: '#1F8A54',
        warning: '#B7791F',
        negative: '#BF3B2C',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,61,46,0.06), 0 1px 0 rgba(15,61,46,0.04)',
      },
      borderRadius: {
        card: '10px',
      },
    },
  },
  plugins: [],
}

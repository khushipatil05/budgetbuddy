/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0f1216',
          soft: '#141922',
          card: 'rgba(20, 25, 34, 0.65)',
        },
        ink: {
          primary: '#E5ECEF',
          muted: '#9BA5AE',
        },
        neon: {
          teal: '#00E5C2',
          orange: '#FF6A3D',
          lime: '#A8FF60',
        },
      },
      boxShadow: {
        glass: '0 1px 0 rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.35) inset',
        glow: '0 0 0 1px rgba(0,229,194,0.4), 0 0 30px rgba(0,229,194,0.25)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backdropBlur: {
        30: '30px',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
      },
      colors: {
        shefa: {
          primary: '#3E8295',
          tealDark: '#347C8E',
          tealMid: '#235D6B',
          tealDeep: '#1A444E',
          sky: '#D3E7EE',
          lightBlue: '#D9E9EE',
          navy: '#003967',
          card: '#F8FAFB',
          text: '#1D1D1D',
          muted: '#7D7D7D',
          profileEnd: '#FDFDFE',
        },
        primary: '#3E8295',
      },
      borderRadius: {
        'shefa-xl': '28px',
        'shefa-2xl': '35px',
        'shefa-nav': '40px',
      },
      backgroundImage: {
        'shefa-splash': 'linear-gradient(180deg, #347C8E 0%, #1A444E 100%)',
        'shefa-login': 'linear-gradient(135deg, #347C8E 0%, #235D6B 50%, #1A444E 100%)',
        'shefa-home': 'linear-gradient(180deg, #347C8E 0%, #D3E7EE 40%, #FFFFFF 60%)',
        'shefa-appointments': 'linear-gradient(135deg, #3E8295 0%, #003967 100%)',
        'shefa-profile': 'linear-gradient(135deg, #3E8295 0%, #FDFDFE 100%)',
        'shefa-cta': 'linear-gradient(90deg, #347C8E 0%, #1A444E 100%)',
        'shefa-card-dark': 'linear-gradient(135deg, #3E8295 0%, #1A444E 100%)',
      },
      boxShadow: {
        'shefa-glass': '0 8px 32px rgba(30, 60, 80, 0.08)',
      },
      backdropBlur: {
        shefa: '15px',
      },
      gridTemplateColumns: {
        'auto-fill-200': 'repeat(auto-fill, minmax(200px, 1fr))',
      },
      keyframes: {
        'shefa-shimmer': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'shefa-shimmer': 'shefa-shimmer 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

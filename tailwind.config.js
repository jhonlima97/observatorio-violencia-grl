/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: { /*Define los puntos a nivel global para todas las utilidades responsivas para el menú */
        'desktop': '1350px', /*Laptop 1366x768 */
      },
        colors: {
          primary: '#efc6cf',
          secondary: '#c400e2',
          accent: '#D6A8E9',
          neutral: '#5A2D71',
          info: '#631412',
          success: '#10B981',
          warning: '#FBBF24',
          danger: '#EF4444',
        },
        fontFamily: {
          sans: ['Inter', ...defaultTheme.fontFamily.sans],
        },
        container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '100%',
          md: '100%',
          lg: '100%',
          xl: '100%',
          '2xl': '200%',
        }
      }
    }
    },
  plugins: [require('tailgrids/plugin')],
}

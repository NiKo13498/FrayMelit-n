/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // detecta los ficheros donde Tailwind debe buscar clases
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8',    // Azul personalizado
        secondary: '#9333EA',  // Morado personalizado
        accent: '#F59E0B',     // Amarillo acento
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        inria: ['"Inria Serif"', 'serif'],    // Fuente título
        inriaSans: ['"Inria Sans"', 'sans'],  // Fuente resto
      },
      keyframes: {
        scaleIn: {
          '0%':   { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
      },
      animation: {
        'scale-in': 'scaleIn 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Colores oficiales OEA Aduanas Chile (Manual de Identidad Corporativa 2023)
        aduana: {
          navy:    '#013171', // Pantone 288C — azul marino oficial
          navyDk: '#001f4d', // variante oscura para fondos
          navyMd: '#012a5e', // variante media
          red:    '#C22A22', // Pantone 485C — rojo oficial
          redDk:  '#9e2019', // variante oscura
          redLt:  '#e83a31', // variante clara
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

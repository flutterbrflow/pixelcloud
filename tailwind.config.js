/**
 * Configuração do Tailwind CSS v4
 * Define cores, fontes e estilos customizados do PixelCloud
 * @type {import('tailwindcss').Config}
 */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#1990e6",
        "primary-dark": "#157abd",
        "background-light": "#f6f7f8",
        "surface-light": "#ffffff",
        "slate-850": "#1e293b",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}

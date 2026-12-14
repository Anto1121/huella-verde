// Importa el plugin oficial de React para que Vite entienda JSX y recargue rápido al editar.
import react from '@vitejs/plugin-react'
// Importa el helper de Vite para estructurar la configuración con autocompletado.
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Configura las herramientas de desarrollo de Vite.
  devtools: {
    // Las activa solo en modo desarrollo ('serve'); si quitas esta línea, también irán en 'build'.
    apply: 'serve',
  },
  // Lista de plugins activos en el proyecto (en este caso, soporte para React).
  plugins: [react()],
})

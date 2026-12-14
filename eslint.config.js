// Importa las configuraciones recomendadas base de ESLint para JavaScript
import js from '@eslint/js'
// Importa listas de variables globales predefinidas (navegador, Node, etc.)
import globals from 'globals'
// Plugin con reglas oficiales para el uso correcto de React Hooks
import reactHooks from 'eslint-plugin-react-hooks'
// Plugin para asegurar compatibilidad con Vite Fast Refresh (recarga rápida)
import reactRefresh from 'eslint-plugin-react-refresh'
// Utilidades de ESLint para definir configuraciones planas (flat config) e ignorar archivos
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Ignora de forma global la carpeta de salida de producción ('dist')
  globalIgnores(['dist']),
  {
    // Aplica este bloque de reglas solo a archivos .js y .jsx
    files: ['**/*.{js,jsx}'],
    // Extiende conjuntos de reglas recomendadas
    extends: [
      js.configs.recommended, // Reglas estándar recomendadas de JS
      reactHooks.configs.flat.recommended, // Reglas para Hooks (dependencias y orden)
      reactRefresh.configs.vite, // Reglas para exportar componentes compatible con Vite
    ],
    // Opciones del entorno y análisis sintáctico del código
    languageOptions: {
      // Habilita variables globales del navegador (window, document, fetch, etc.)
      globals: globals.browser,
      // Configura el parser para que entienda sintaxis JSX
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
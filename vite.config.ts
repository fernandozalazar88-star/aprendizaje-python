import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ')

/**
 * Inyecta la CSP solo en el build de producción: el servidor de desarrollo
 * de Vite necesita scripts inline para el HMR de React.
 */
function injectContentSecurityPolicy(): Plugin {
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content: CONTENT_SECURITY_POLICY,
          },
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}

export default defineConfig({
  // Rutas relativas: el build funciona igual servido desde la raíz,
  // desde una subcarpeta o dentro de un WebView (file:///android_asset).
  base: './',
  plugins: [react(), injectContentSecurityPolicy()],
  server: {
    port: 5173,
  },
})

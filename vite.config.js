import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'

const API_DIR = fileURLToPath(new URL('./api/', import.meta.url))
const API_KEYS = ['KENARI_API_KEY', 'VITE_KENARI_API_KEY', 'GEMINI_API_KEY']

// Vercel menjalankan folder /api di internet. Plugin ini melakukan hal yang sama
// untuk `npm run dev` dan `npm run preview`, jadi chat-nya bisa dicoba di komputer.
// Kuncinya dibaca dari `.env.local` dan tidak pernah ikut ke browser.
function localApi() {
  const serve = (mode, load) => {
    const env = loadEnv(mode, process.cwd(), '')
    for (const name of API_KEYS) {
      if (env[name] && !process.env[name]) process.env[name] = env[name]
    }
    return async (req, res, next) => {
      const name = req.url.match(/^\/api\/([a-z][a-z-]*)(?:\?|$)/)?.[1]
      if (!name || !existsSync(`${API_DIR}${name}.js`)) return next()
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        req.body = chunks.length > 0 ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}
        res.status = (code) => Object.assign(res, { statusCode: code })
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(data))
        }
        const { default: handler } = await load(name)
        await handler(req, res)
      } catch (err) {
        next(err)
      }
    }
  }
  return {
    name: 'zae-local-api',
    configureServer(server) {
      server.middlewares.use(
        serve(server.config.mode, (name) => server.ssrLoadModule(`/api/${name}.js`)),
      )
    },
    configurePreviewServer(server) {
      server.middlewares.use(
        serve(server.config.mode, (name) => import(pathToFileURL(`${API_DIR}${name}.js`).href)),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), localApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    target: 'esnext',
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react', 'react-icons'],
          'vendor-three': ['three'],
        },
      },
    },
    chunkSizeWarningLimit: 800,
  },
})

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'
import { fileURLToPath } from 'url'
import { seedDatabase } from './seed.js'
import publicRoutes from './routes/public.js'
import adminRoutes from './routes/admin.js'
import uploadRoutes from './routes/upload.js'
import { uploadsDir } from './services/upload.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 3001
const isProd = process.env.NODE_ENV === 'production'

seedDatabase()

const app = express()

app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: isProd ? false : true }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'terminal3-api' })
})

app.use('/api', publicRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/admin', uploadRoutes)
app.use('/uploads', express.static(uploadsDir))

if (isProd) {
  const distPath = path.join(__dirname, '../dist')
  app.use(express.static(distPath))
  app.get(/^\/(?!api).*/, (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Erreur serveur interne' })
})

const server = app.listen(PORT, () => {
  console.log(`API TERMINAL 3 → http://localhost:${PORT}`)
})

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Le port ${PORT} est déjà utilisé.`)
    console.error('   Arrêtez l\'autre instance (Ctrl+C) ou exécutez :')
    console.error(`   netstat -ano | findstr :${PORT}`)
    console.error('   taskkill /PID <PID> /F\n')
    process.exit(1)
  }
  throw err
})

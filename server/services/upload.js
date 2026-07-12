import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import multer from 'multer'
import crypto from 'crypto'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const uploadsDir = process.env.UPLOADS_DIR || path.join(__dirname, '../uploads')

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
const MAX_SIZE = 5 * 1024 * 1024 // 5 Mo

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg'
    const safe = crypto.randomBytes(16).toString('hex')
    cb(null, `${Date.now()}-${safe}${ext}`)
  },
})

function fileFilter(_req, file, cb) {
  if (!ALLOWED.has(file.mimetype)) {
    return cb(new Error('Format non autorisé (JPEG, PNG, WebP, GIF uniquement).'))
  }
  cb(null, true)
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE },
})

export function publicUploadUrl(filename, req) {
  if (process.env.APP_URL) {
    return `${process.env.APP_URL.replace(/\/$/, '')}/uploads/${filename}`
  }
  const host = req.get('host')
  const proto = req.protocol
  return `${proto}://${host}/uploads/${filename}`
}

import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import { authMiddleware } from '../middleware/auth.js'
import { upload, publicUploadUrl, uploadsDir } from '../services/upload.js'

const router = Router()

router.post('/upload', authMiddleware, (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      const msg = err.code === 'LIMIT_FILE_SIZE'
        ? 'Fichier trop volumineux (max 5 Mo).'
        : err.message
      return res.status(400).json({ error: msg })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier reçu.' })
    }
    res.status(201).json({
      ok: true,
      url: publicUploadUrl(req.file.filename, req),
      filename: req.file.filename,
    })
  })
})

router.delete('/upload/:filename', authMiddleware, (req, res) => {
  const filename = path.basename(req.params.filename)
  const filePath = path.join(uploadsDir, filename)
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Fichier introuvable' })
  }
  fs.unlinkSync(filePath)
  res.json({ ok: true })
})

export default router

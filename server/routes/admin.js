import { Router } from 'express'
import bcrypt from 'bcryptjs'
import db from '../db.js'
import { authMiddleware, signToken } from '../middleware/auth.js'
import { getAllContent, getContentKey, setContentKey } from '../seed.js'

const router = Router()

const CONTENT_KEYS = [
  'site', 'sections', 'hero', 'services', 'stats', 'projects',
  'values', 'clients', 'process', 'navLinks',
]

router.post('/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis.' })
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim().toLowerCase())
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Identifiants incorrects.' })
  }

  const token = signToken(user)
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name },
  })
})

router.use(authMiddleware)

router.get('/me', (req, res) => {
  const user = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?').get(req.user.id)
  if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' })
  res.json({ user })
})

router.get('/content', (_req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json(getAllContent())
})

router.put('/content/:key', (req, res) => {
  const { key } = req.params
  if (!CONTENT_KEYS.includes(key)) {
    return res.status(400).json({ error: 'Clé de contenu invalide.' })
  }
  setContentKey(key, req.body)
  res.json({ ok: true, data: getContentKey(key) })
})

router.get('/submissions', (req, res) => {
  const { status, type } = req.query
  let sql = 'SELECT * FROM submissions WHERE 1=1'
  const params = []

  if (status) {
    sql += ' AND status = ?'
    params.push(status)
  }
  if (type) {
    sql += ' AND type = ?'
    params.push(type)
  }

  sql += ' ORDER BY created_at DESC'
  const rows = db.prepare(sql).all(...params)
  res.json(rows)
})

router.get('/submissions/stats', (_req, res) => {
  const stats = db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_count,
      SUM(CASE WHEN type = 'devis' THEN 1 ELSE 0 END) as devis_count,
      SUM(CASE WHEN type = 'contact' THEN 1 ELSE 0 END) as contact_count
    FROM submissions
  `).get()
  res.json(stats)
})

router.get('/submissions/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM submissions WHERE id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ error: 'Message introuvable' })
  res.json(row)
})

router.patch('/submissions/:id', (req, res) => {
  const { status, admin_notes } = req.body
  const allowed = ['new', 'read', 'replied', 'archived']
  if (status && !allowed.includes(status)) {
    return res.status(400).json({ error: 'Statut invalide.' })
  }

  const existing = db.prepare('SELECT id FROM submissions WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Message introuvable' })

  db.prepare(`
    UPDATE submissions
    SET status = COALESCE(?, status),
        admin_notes = COALESCE(?, admin_notes),
        updated_at = datetime('now')
    WHERE id = ?
  `).run(status || null, admin_notes ?? null, req.params.id)

  const row = db.prepare('SELECT * FROM submissions WHERE id = ?').get(req.params.id)
  res.json(row)
})

router.delete('/submissions/:id', (req, res) => {
  const result = db.prepare('DELETE FROM submissions WHERE id = ?').run(req.params.id)
  if (!result.changes) return res.status(404).json({ error: 'Message introuvable' })
  res.json({ ok: true })
})

router.put('/password', (req, res) => {
  const { currentPassword, newPassword } = req.body
  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({ error: 'Mot de passe actuel et nouveau (8 car. min.) requis.' })
  }

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)
  if (!bcrypt.compareSync(currentPassword, user.password_hash)) {
    return res.status(401).json({ error: 'Mot de passe actuel incorrect.' })
  }

  const hash = bcrypt.hashSync(newPassword, 12)
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, user.id)
  res.json({ ok: true })
})

export default router

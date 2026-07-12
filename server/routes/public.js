import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import db from '../db.js'
import { getAllContent } from '../seed.js'
import { notifyNewSubmission } from '../services/email.js'

const router = Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Trop de messages envoyés. Réessayez dans 15 minutes.' },
})

router.get('/content', (_req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json(getAllContent())
})

router.post('/contact', contactLimiter, (req, res) => {
  const { name, email, phone, subject, message, type = 'contact' } = req.body

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Nom, email et message sont obligatoires.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Adresse email invalide.' })
  }

  const allowedTypes = ['contact', 'devis']
  const submissionType = allowedTypes.includes(type) ? type : 'contact'

  const result = db.prepare(`
    INSERT INTO submissions (type, name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    submissionType,
    name.trim().slice(0, 120),
    email.trim().slice(0, 120),
    phone?.trim().slice(0, 30) || null,
    subject?.trim().slice(0, 200) || null,
    message.trim().slice(0, 5000)
  )

  const submission = {
    id: result.lastInsertRowid,
    type: submissionType,
    name: name.trim(),
    email: email.trim(),
    phone: phone?.trim() || null,
    subject: subject?.trim() || null,
    message: message.trim(),
  }

  notifyNewSubmission(submission).catch((err) => console.error('Email notification:', err))

  res.status(201).json({ ok: true, id: submission.id })
})

export default router

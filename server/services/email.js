import nodemailer from 'nodemailer'

const enabled = process.env.MAIL_ENABLED === 'true'

function isValidEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function getNotifyEmail() {
  const notify = process.env.NOTIFY_EMAIL?.trim()
  if (isValidEmail(notify)) return notify
  const user = process.env.SMTP_USER?.trim()
  if (isValidEmail(user)) {
    if (notify) console.warn(`NOTIFY_EMAIL invalide ("${notify}") — utilisation de SMTP_USER`)
    return user
  }
  return null
}

function getTransporter() {
  if (!enabled) return null

  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    console.warn('MAIL_ENABLED=true mais SMTP_HOST/USER/PASS manquants — emails désactivés')
    return null
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
}

const transporter = getTransporter()

export async function notifyNewSubmission(submission) {
  if (!transporter) return { sent: false, reason: 'mail_disabled' }

  const to = getNotifyEmail()
  if (!to) {
    console.error('Email notification: NOTIFY_EMAIL / SMTP_USER invalide ou manquant')
    return { sent: false, reason: 'invalid_recipient' }
  }

  const from = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER
  const typeLabel = submission.type === 'devis' ? 'Demande de devis' : 'Message contact'
  const dashboardUrl = process.env.APP_URL
    ? `${process.env.APP_URL.replace(/\/$/, '')}/admin/messages`
    : 'http://localhost:5173/admin/messages'

  const html = `
    <h2>Nouveau ${typeLabel} — TERMINAL 3</h2>
    <p><strong>Nom :</strong> ${escapeHtml(submission.name)}</p>
    <p><strong>Email :</strong> <a href="mailto:${escapeHtml(submission.email)}">${escapeHtml(submission.email)}</a></p>
    ${submission.phone ? `<p><strong>Téléphone :</strong> ${escapeHtml(submission.phone)}</p>` : ''}
    ${submission.subject ? `<p><strong>Sujet :</strong> ${escapeHtml(submission.subject)}</p>` : ''}
    <p><strong>Message :</strong></p>
    <pre style="white-space:pre-wrap;font-family:sans-serif;background:#f5f5f5;padding:12px;border-radius:8px">${escapeHtml(submission.message)}</pre>
    <p><a href="${dashboardUrl}">Ouvrir le dashboard →</a></p>
  `

  try {
    const info = await transporter.sendMail({
      from: from.includes('<') ? from : `"TERMINAL 3" <${from}>`,
      to,
      subject: `[TERMINAL 3] ${typeLabel} — ${submission.name}`,
      html,
      replyTo: submission.email,
    })
    console.log(`Email envoyé → ${to} (${info.messageId})`)
    return { sent: true }
  } catch (err) {
    console.error('Erreur envoi email:', err.message)
    return { sent: false, reason: err.message }
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

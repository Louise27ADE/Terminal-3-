import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'

export default function SiteSettings() {
  const [site, setSite] = useState(null)
  const { save, saving, message, error } = useAdminSave('site')

  useEffect(() => {
    api.getAdminContent().then((c) => {
      setSite({
        ...c.site,
        social: c.site?.social || { facebook: '#', instagram: '#', linkedin: '#' },
      })
    })
  }, [])

  if (!site) return <p className="admin-muted">Chargement…</p>

  const update = (key, value) => setSite({ ...site, [key]: value })
  const updateSocial = (key, value) =>
    setSite({ ...site, social: { ...site.social, [key]: value } })

  const handleSave = async () => {
    const saved = await save(site)
    if (saved) setSite(saved)
  }

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Paramètres du site</h1>
        <p>Coordonnées, réseaux sociaux et informations générales</p>
      </header>

      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-form card">
        <div className="admin-form__grid">
          <div className="field">
            <label>Nom de l’agence</label>
            <input value={site.name} onChange={(e) => update('name', e.target.value)} />
          </div>
          <div className="field">
            <label>Slogan</label>
            <input value={site.tagline} onChange={(e) => update('tagline', e.target.value)} />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" value={site.email} onChange={(e) => update('email', e.target.value)} />
          </div>
          <div className="field">
            <label>Téléphone</label>
            <input value={site.phone} onChange={(e) => update('phone', e.target.value)} />
          </div>
          <div className="field">
            <label>Adresse</label>
            <input value={site.address} onChange={(e) => update('address', e.target.value)} />
          </div>
          <div className="field">
            <label>WhatsApp (sans + ni espaces)</label>
            <input value={site.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} />
          </div>
          <div className="field admin-form__full">
            <label>Description footer</label>
            <textarea rows={2} value={site.footerDesc || ''} onChange={(e) => update('footerDesc', e.target.value)} />
          </div>
        </div>

        <h3>Réseaux sociaux</h3>
        <div className="admin-form__grid">
          <div className="field">
            <label>Facebook</label>
            <input value={site.social.facebook} onChange={(e) => updateSocial('facebook', e.target.value)} />
          </div>
          <div className="field">
            <label>Instagram</label>
            <input value={site.social.instagram} onChange={(e) => updateSocial('instagram', e.target.value)} />
          </div>
          <div className="field">
            <label>LinkedIn</label>
            <input value={site.social.linkedin} onChange={(e) => updateSocial('linkedin', e.target.value)} />
          </div>
        </div>

        <button type="button" className="btn btn--primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}

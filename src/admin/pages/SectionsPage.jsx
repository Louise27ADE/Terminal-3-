import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'
import ImageUpload from '../components/ImageUpload.jsx'

const SECTION_LABELS = {
  clients: 'Bandeau clients',
  services: 'Services',
  about: 'À propos',
  stats: 'Statistiques',
  process: 'Processus',
  projects: 'Projets',
  contact: 'Contact',
  whatsapp: 'Bouton WhatsApp',
}

export default function SectionsPage() {
  const [sections, setSections] = useState(null)
  const { save, saving, message, error } = useAdminSave('sections')

  useEffect(() => {
    api.getAdminContent().then((c) => setSections(c.sections))
  }, [])

  if (!sections) return <p className="admin-muted">Chargement…</p>

  const toggle = (key) => {
    setSections({
      ...sections,
      [key]: { ...sections[key], enabled: !sections[key]?.enabled },
    })
  }

  const updateField = (key, field, value) => {
    setSections({
      ...sections,
      [key]: { ...sections[key], [field]: value },
    })
  }

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Sections du site</h1>
        <p>Activez ou désactivez les sections et modifiez leurs titres</p>
      </header>

      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-sections">
        {Object.entries(SECTION_LABELS).map(([key, label]) => {
          const sec = sections[key] || {}
          return (
            <div key={key} className="card admin-section-card">
              <div className="admin-section-card__head">
                <h3>{label}</h3>
                <label className="admin-toggle">
                  <input type="checkbox" checked={sec.enabled !== false} onChange={() => toggle(key)} />
                  <span>{sec.enabled !== false ? 'Visible' : 'Masquée'}</span>
                </label>
              </div>

              {key === 'clients' && (
                <div className="field">
                  <label>Libellé</label>
                  <input value={sec.label || ''} onChange={(e) => updateField(key, 'label', e.target.value)} />
                </div>
              )}

              {['services', 'process', 'projects', 'contact'].includes(key) && (
                <>
                  <div className="field">
                    <label>Surtitre (eyebrow)</label>
                    <input value={sec.eyebrow || ''} onChange={(e) => updateField(key, 'eyebrow', e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Titre</label>
                    <input value={sec.title || ''} onChange={(e) => updateField(key, 'title', e.target.value)} />
                  </div>
                  {key !== 'contact' && (
                    <div className="field">
                      <label>Sous-titre</label>
                      <input value={sec.subtitle || ''} onChange={(e) => updateField(key, 'subtitle', e.target.value)} />
                    </div>
                  )}
                  {key === 'contact' && (
                    <div className="field">
                      <label>Description</label>
                      <textarea rows={2} value={sec.description || ''} onChange={(e) => updateField(key, 'description', e.target.value)} />
                    </div>
                  )}
                </>
              )}

              {key === 'about' && (
                <>
                  <div className="field"><label>Surtitre</label><input value={sec.eyebrow || ''} onChange={(e) => updateField(key, 'eyebrow', e.target.value)} /></div>
                  <div className="field"><label>Titre</label><input value={sec.title || ''} onChange={(e) => updateField(key, 'title', e.target.value)} /></div>
                  <div className="field"><label>Paragraphe 1</label><textarea rows={3} value={sec.paragraph1 || ''} onChange={(e) => updateField(key, 'paragraph1', e.target.value)} /></div>
                  <div className="field"><label>Paragraphe 2</label><textarea rows={3} value={sec.paragraph2 || ''} onChange={(e) => updateField(key, 'paragraph2', e.target.value)} /></div>
                  <div className="field admin-form__full">
                    <ImageUpload label="Image À propos" value={sec.image || ''} onChange={(url) => updateField(key, 'image', url)} />
                  </div>
                  <div className="admin-form__grid">
                    <div className="field"><label>Badge chiffre</label><input value={sec.badgeValue || ''} onChange={(e) => updateField(key, 'badgeValue', e.target.value)} /></div>
                    <div className="field"><label>Badge texte</label><input value={sec.badgeLabel || ''} onChange={(e) => updateField(key, 'badgeLabel', e.target.value)} /></div>
                  </div>
                </>
              )}

              {key === 'whatsapp' && (
                <div className="field">
                  <label>Message pré-rempli WhatsApp</label>
                  <textarea rows={2} value={sec.message || ''} onChange={(e) => updateField(key, 'message', e.target.value)} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <button type="button" className="btn btn--primary" onClick={async () => { const s = await save(sections); if (s) setSections(s) }} disabled={saving}>
        {saving ? 'Enregistrement…' : 'Enregistrer toutes les sections'}
      </button>
    </div>
  )
}

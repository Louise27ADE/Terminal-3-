import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'

const ICONS = ['code', 'mobile', 'design', 'community', 'training', 'seo']

export default function ServicesEditor() {
  const [items, setItems] = useState(null)
  const { save, saving, message, error } = useAdminSave('services')

  useEffect(() => {
    api.getAdminContent().then((c) => setItems(c.services))
  }, [])

  if (!items) return <p className="admin-muted">Chargement…</p>

  const update = (i, field, value) => {
    const next = [...items]
    next[i] = { ...next[i], [field]: value }
    setItems(next)
  }

  const add = () => setItems([...items, { icon: 'code', title: '', text: '' }])
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i))

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Services</h1>
        <p>Gérez la liste des services affichés sur le site</p>
      </header>

      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-list">
        {items.map((s, i) => (
          <div key={i} className="card admin-list-card">
            <div className="admin-form__grid">
              <div className="field">
                <label>Icône</label>
                <select value={s.icon} onChange={(e) => update(i, 'icon', e.target.value)}>
                  {ICONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Titre</label>
                <input value={s.title} onChange={(e) => update(i, 'title', e.target.value)} />
              </div>
              <div className="field admin-form__full">
                <label>Description</label>
                <textarea rows={2} value={s.text} onChange={(e) => update(i, 'text', e.target.value)} />
              </div>
            </div>
            <button type="button" className="btn btn--ghost" onClick={() => remove(i)}>Supprimer</button>
          </div>
        ))}
      </div>

      <div className="admin-form-actions">
        <button type="button" className="btn btn--ghost" onClick={add}>+ Ajouter un service</button>
        <button type="button" className="btn btn--primary" onClick={async () => { const s = await save(items); if (s) setItems(s) }} disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}

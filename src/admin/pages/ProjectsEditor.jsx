import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'
import ImageUpload from '../components/ImageUpload.jsx'
export default function ProjectsEditor() {
  const [items, setItems] = useState(null)
  const { save, saving, message, error } = useAdminSave('projects')

  useEffect(() => {
    api.getAdminContent().then((c) => setItems(c.projects))
  }, [])

  if (!items) return <p className="admin-muted">Chargement…</p>

  const update = (i, field, value) => {
    const next = [...items]
    next[i] = { ...next[i], [field]: value }
    setItems(next)
  }

  const add = () => setItems([...items, { title: '', category: '', img: '' }])
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i))

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Projets</h1>
        <p>Gérez la galerie de réalisations</p>
      </header>

      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-list">
        {items.map((p, i) => (
          <div key={i} className="card admin-list-card">
            <div className="admin-form__grid">
              <div className="field"><label>Titre</label><input value={p.title} onChange={(e) => update(i, 'title', e.target.value)} /></div>
              <div className="field"><label>Catégorie</label><input value={p.category} onChange={(e) => update(i, 'category', e.target.value)} /></div>
              <div className="field admin-form__full">
                <ImageUpload label="Image du projet" value={p.img} onChange={(url) => update(i, 'img', url)} />
              </div>
            </div>
            <button type="button" className="btn btn--ghost" onClick={() => remove(i)}>Supprimer</button>          </div>
        ))}
      </div>

      <div className="admin-form-actions">
        <button type="button" className="btn btn--ghost" onClick={add}>+ Ajouter un projet</button>
        <button type="button" className="btn btn--primary" onClick={async () => { const s = await save(items); if (s) setItems(s) }} disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}

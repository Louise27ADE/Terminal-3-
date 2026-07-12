import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'
import ImageUpload from '../components/ImageUpload.jsx'

export default function HeroEditor() {
  const [hero, setHero] = useState(null)
  const { save, saving, message, error } = useAdminSave('hero')

  useEffect(() => {
    api.getAdminContent().then((c) => setHero(c.hero))
  }, [])

  if (!hero) return <p className="admin-muted">Chargement…</p>

  const update = (key, value) => setHero({ ...hero, [key]: value })

  const updateStat = (i, field, value) => {
    const miniStats = [...(hero.miniStats || [])]
    miniStats[i] = { ...miniStats[i], [field]: value }
    setHero({ ...hero, miniStats })
  }

  const addStat = () => {
    setHero({ ...hero, miniStats: [...(hero.miniStats || []), { value: '', label: '' }] })
  }

  const removeStat = (i) => {
    setHero({ ...hero, miniStats: hero.miniStats.filter((_, idx) => idx !== i) })
  }

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Section Accueil (Hero)</h1>
        <p>Textes, image et statistiques de la bannière principale</p>
      </header>

      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-form card">
        <div className="admin-form__grid">
          <div className="field"><label>Surtitre</label><input value={hero.eyebrow || ''} onChange={(e) => update('eyebrow', e.target.value)} /></div>
          <div className="field"><label>Titre ligne 1</label><input value={hero.titleLine1 || ''} onChange={(e) => update('titleLine1', e.target.value)} /></div>
          <div className="field"><label>Titre surligné</label><input value={hero.titleHighlight || ''} onChange={(e) => update('titleHighlight', e.target.value)} /></div>
          <div className="field admin-form__full"><label>Texte descriptif</label><textarea rows={3} value={hero.text || ''} onChange={(e) => update('text', e.target.value)} /></div>
          <div className="field admin-form__full">
            <ImageUpload label="Image Hero" value={hero.image} onChange={(url) => update('image', url)} />
          </div>
          <div className="field"><label>Bouton principal</label><input value={hero.ctaPrimary || ''} onChange={(e) => update('ctaPrimary', e.target.value)} /></div>
          <div className="field"><label>Bouton secondaire</label><input value={hero.ctaSecondary || ''} onChange={(e) => update('ctaSecondary', e.target.value)} /></div>
          <div className="field"><label>Badge flottant</label><input value={hero.floatBadge || ''} onChange={(e) => update('floatBadge', e.target.value)} /></div>
        </div>

        <h3>Mini-statistiques</h3>
        {(hero.miniStats || []).map((s, i) => (
          <div key={i} className="admin-list-item">
            <input placeholder="Valeur" value={s.value} onChange={(e) => updateStat(i, 'value', e.target.value)} />
            <input placeholder="Label" value={s.label} onChange={(e) => updateStat(i, 'label', e.target.value)} />
            <button type="button" className="btn btn--ghost" onClick={() => removeStat(i)}>×</button>
          </div>
        ))}
        <button type="button" className="btn btn--ghost" onClick={addStat}>+ Ajouter une stat</button>

        <div style={{ marginTop: 24 }}>
          <button type="button" className="btn btn--primary" onClick={async () => { const s = await save(hero); if (s) setHero(s) }} disabled={saving}>
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}

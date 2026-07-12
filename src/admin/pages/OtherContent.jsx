import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { useAdminSave } from '../useAdminSave.js'

const ICONS = ['code', 'mobile', 'design', 'community', 'training', 'seo']

function ListEditor({ title, desc, contentKey, fields, defaultItem }) {
  const [items, setItems] = useState(null)
  const { save, saving, message, error } = useAdminSave(contentKey)

  useEffect(() => {
    api.getAdminContent().then((c) => setItems(c[contentKey]))
  }, [contentKey])

  if (!items) return null

  const update = (i, field, value) => {
    const next = [...items]
    next[i] = { ...next[i], [field]: value }
    setItems(next)
  }

  return (
    <section className="admin-content-block">
      <h2>{title}</h2>
      <p className="admin-muted">{desc}</p>
      {message && <p className="admin-alert admin-alert--ok">{message}</p>}
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      {items.map((item, i) => (
        <div key={i} className="card admin-list-card">
          <div className="admin-form__grid">
            {fields.map((f) => (
              <div key={f.key} className={`field${f.full ? ' admin-form__full' : ''}`}>
                <label>{f.label}</label>
                {f.type === 'select' ? (
                  <select value={item[f.key]} onChange={(e) => update(i, f.key, e.target.value)}>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea rows={2} value={item[f.key]} onChange={(e) => update(i, f.key, e.target.value)} />
                ) : (
                  <input value={item[f.key]} onChange={(e) => update(i, f.key, e.target.value)} />
                )}
              </div>
            ))}
          </div>
          <button type="button" className="btn btn--ghost" onClick={() => setItems(items.filter((_, idx) => idx !== i))}>Supprimer</button>
        </div>
      ))}

      <div className="admin-form-actions">
        <button type="button" className="btn btn--ghost" onClick={() => setItems([...items, defaultItem])}>+ Ajouter</button>
        <button type="button" className="btn btn--primary" onClick={async () => { const s = await save(items); if (s) setItems(s) }} disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </section>
  )
}

export default function OtherContent() {
  const [navLinks, setNavLinks] = useState(null)
  const [clients, setClients] = useState(null)
  const navSave = useAdminSave('navLinks')
  const clientsSave = useAdminSave('clients')

  useEffect(() => {
    api.getAdminContent().then((c) => {
      setNavLinks(c.navLinks)
      setClients(c.clients)
    })
  }, [])

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Autres contenus</h1>
        <p>Statistiques, valeurs, processus, navigation et clients</p>
      </header>

      <ListEditor
        title="Statistiques"
        desc="Chiffres clés affichés sur la bande sombre"
        contentKey="stats"
        defaultItem={{ value: '', label: '' }}
        fields={[
          { key: 'value', label: 'Valeur' },
          { key: 'label', label: 'Label' },
        ]}
      />

      <ListEditor
        title="Valeurs (À propos)"
        desc="Cartes de valeurs sous la section À propos"
        contentKey="values"
        defaultItem={{ icon: 'design', title: '', text: '' }}
        fields={[
          { key: 'icon', label: 'Icône', type: 'select', options: ICONS },
          { key: 'title', label: 'Titre' },
          { key: 'text', label: 'Texte', type: 'textarea', full: true },
        ]}
      />

      <ListEditor
        title="Processus"
        desc="Étapes de la méthode de travail"
        contentKey="process"
        defaultItem={{ step: '', title: '', text: '' }}
        fields={[
          { key: 'step', label: 'Numéro' },
          { key: 'title', label: 'Titre' },
          { key: 'text', label: 'Description', type: 'textarea', full: true },
        ]}
      />

      {navLinks && (
        <section className="admin-content-block">
          <h2>Navigation</h2>
          {navSave.message && <p className="admin-alert admin-alert--ok">{navSave.message}</p>}
          {navLinks.map((link, i) => (
            <div key={i} className="admin-list-item">
              <input value={link.label} onChange={(e) => {
                const n = [...navLinks]; n[i] = { ...n[i], label: e.target.value }; setNavLinks(n)
              }} placeholder="Label" />
              <input value={link.href} onChange={(e) => {
                const n = [...navLinks]; n[i] = { ...n[i], href: e.target.value }; setNavLinks(n)
              }} placeholder="#section" />
              <label className="admin-toggle">
                <input type="checkbox" checked={link.enabled !== false} onChange={() => {
                  const n = [...navLinks]; n[i] = { ...n[i], enabled: !link.enabled }; setNavLinks(n)
                }} />
                Visible
              </label>
              <button type="button" className="btn btn--ghost" onClick={() => setNavLinks(navLinks.filter((_, idx) => idx !== i))}>×</button>
            </div>
          ))}
          <div className="admin-form-actions">
            <button type="button" className="btn btn--ghost" onClick={() => setNavLinks([...navLinks, { label: '', href: '#', enabled: true }])}>+ Lien</button>
            <button type="button" className="btn btn--primary" onClick={async () => { const s = await navSave.save(navLinks); if (s) setNavLinks(s) }} disabled={navSave.saving}>Enregistrer navigation</button>
          </div>
        </section>
      )}

      {clients && (
        <section className="admin-content-block">
          <h2>Clients (logos texte)</h2>
          {clientsSave.message && <p className="admin-alert admin-alert--ok">{clientsSave.message}</p>}
          {clients.map((name, i) => (
            <div key={i} className="admin-list-item">
              <input value={name} onChange={(e) => {
                const n = [...clients]; n[i] = e.target.value; setClients(n)
              }} />
              <button type="button" className="btn btn--ghost" onClick={() => setClients(clients.filter((_, idx) => idx !== i))}>×</button>
            </div>
          ))}
          <div className="admin-form-actions">
            <button type="button" className="btn btn--ghost" onClick={() => setClients([...clients, ''])}>+ Client</button>
            <button type="button" className="btn btn--primary" onClick={async () => { const s = await clientsSave.save(clients); if (s) setClients(s) }} disabled={clientsSave.saving}>Enregistrer clients</button>
          </div>
        </section>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'

const STATUS_LABELS = {
  new: 'Nouveau',
  read: 'Lu',
  replied: 'Répondu',
  archived: 'Archivé',
}

export default function Submissions() {
  const [list, setList] = useState([])
  const [filter, setFilter] = useState({ status: '', type: '' })
  const [selected, setSelected] = useState(null)
  const [notes, setNotes] = useState('')
  const [msg, setMsg] = useState(null)

  const load = () => {
    api.getSubmissions(filter).then(setList).catch(console.error)
  }

  useEffect(() => { load() }, [filter.status, filter.type])

  const openItem = (item) => {
    setSelected(item)
    setNotes(item.admin_notes || '')
    if (item.status === 'new') {
      api.updateSubmission(item.id, { status: 'read' }).then((updated) => {
        setSelected(updated)
        load()
      })
    }
  }

  const updateStatus = async (status) => {
    if (!selected) return
    const updated = await api.updateSubmission(selected.id, { status, admin_notes: notes })
    setSelected(updated)
    setMsg('Statut mis à jour')
    load()
  }

  const saveNotes = async () => {
    if (!selected) return
    const updated = await api.updateSubmission(selected.id, { admin_notes: notes })
    setSelected(updated)
    setMsg('Notes enregistrées')
    load()
  }

  const remove = async () => {
    if (!selected || !confirm('Supprimer ce message ?')) return
    await api.deleteSubmission(selected.id)
    setSelected(null)
    load()
  }

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Messages & devis</h1>
        <p>Consultez et traitez les demandes reçues via le formulaire</p>
      </header>

      {msg && <p className="admin-alert admin-alert--ok">{msg}</p>}

      <div className="admin-filters">
        <select value={filter.type} onChange={(e) => setFilter({ ...filter, type: e.target.value })}>
          <option value="">Tous les types</option>
          <option value="devis">Devis</option>
          <option value="contact">Contact</option>
        </select>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
          <option value="">Tous les statuts</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <div className="admin-split">
        <div className="admin-card card admin-inbox">
          {list.length === 0 ? (
            <p className="admin-muted">Aucun message.</p>
          ) : (
            list.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`admin-inbox__item${selected?.id === m.id ? ' is-active' : ''}${m.status === 'new' ? ' is-new' : ''}`}
                onClick={() => openItem(m)}
              >
                <div className="admin-inbox__top">
                  <strong>{m.name}</strong>
                  <span>{new Date(m.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="admin-inbox__meta">
                  <span className={`admin-badge admin-badge--${m.type}`}>{m.type}</span>
                  <span className={`admin-status admin-status--${m.status}`}>{STATUS_LABELS[m.status]}</span>
                </div>
                <p>{m.subject || m.message.slice(0, 80)}…</p>
              </button>
            ))
          )}
        </div>

        <div className="admin-card card admin-detail">
          {!selected ? (
            <p className="admin-muted">Sélectionnez un message</p>
          ) : (
            <>
              <h2>{selected.name}</h2>
              <p><a href={`mailto:${selected.email}`}>{selected.email}</a></p>
              {selected.phone && <p>Tél. {selected.phone}</p>}
              <p className="admin-muted">{new Date(selected.created_at).toLocaleString('fr-FR')}</p>
              {selected.subject && <p><strong>Sujet :</strong> {selected.subject}</p>}
              <div className="admin-detail__message">{selected.message}</div>

              <div className="admin-detail__actions">
                <select value={selected.status} onChange={(e) => updateStatus(e.target.value)}>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
                <button type="button" className="btn btn--ghost" onClick={remove}>Supprimer</button>
              </div>

              <div className="field">
                <label>Notes internes</label>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
                <button type="button" className="btn btn--primary" onClick={saveNotes}>Enregistrer les notes</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

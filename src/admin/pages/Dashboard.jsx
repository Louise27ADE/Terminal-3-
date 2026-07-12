import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client.js'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])

  useEffect(() => {
    Promise.all([api.getSubmissionStats(), api.getSubmissions()])
      .then(([s, list]) => {
        setStats(s)
        setRecent(list.slice(0, 5))
      })
      .catch(console.error)
  }, [])

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <h1>Tableau de bord</h1>
        <p>Vue d’ensemble de l’activité du site</p>
      </header>

      <div className="admin-stats-grid">
        <div className="admin-stat card">
          <span className="admin-stat__label">Messages total</span>
          <strong>{stats?.total ?? '—'}</strong>
        </div>
        <div className="admin-stat card">
          <span className="admin-stat__label">Non lus</span>
          <strong className="text-accent">{stats?.new_count ?? '—'}</strong>
        </div>
        <div className="admin-stat card">
          <span className="admin-stat__label">Devis</span>
          <strong>{stats?.devis_count ?? '—'}</strong>
        </div>
        <div className="admin-stat card">
          <span className="admin-stat__label">Contacts</span>
          <strong>{stats?.contact_count ?? '—'}</strong>
        </div>
      </div>

      <section className="admin-card card">
        <div className="admin-card__head">
          <h2>Derniers messages</h2>
          <Link to="/admin/messages">Tout voir →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="admin-muted">Aucun message pour le moment.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Nom</th>
                  <th>Type</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((m) => (
                  <tr key={m.id}>
                    <td>{new Date(m.created_at).toLocaleDateString('fr-FR')}</td>
                    <td>{m.name}</td>
                    <td><span className={`admin-badge admin-badge--${m.type}`}>{m.type}</span></td>
                    <td><span className={`admin-status admin-status--${m.status}`}>{m.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="admin-quick-links">
        <Link to="/admin/parametres" className="card admin-quick">Paramètres du site</Link>
        <Link to="/admin/sections" className="card admin-quick">Gérer les sections</Link>
        <Link to="/admin/messages" className="card admin-quick">Messages & devis</Link>
      </div>
    </div>
  )
}

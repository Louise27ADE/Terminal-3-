import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import Logo from '../components/Logo.jsx'

const nav = [
  { to: '/admin', end: true, label: 'Tableau de bord' },
  { to: '/admin/messages', label: 'Messages & devis' },
  { to: '/admin/parametres', label: 'Paramètres du site' },
  { to: '/admin/sections', label: 'Sections' },
  { to: '/admin/hero', label: 'Accueil (Hero)' },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/projets', label: 'Projets' },
  { to: '/admin/contenu', label: 'Autres contenus' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <div className="admin__brand">
          <Logo variant="admin" />
          <div>
            <strong>TERMINAL 3</strong>
            <small>Administration</small>
          </div>
        </div>
        <nav className="admin__nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin__nav-link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin__sidebar-foot">
          <p>{user?.email}</p>
          <a href="/" target="_blank" rel="noreferrer">Voir le site →</a>
          <button type="button" className="admin__logout" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </aside>
      <main className="admin__main">
        <Outlet />
      </main>
    </div>
  )
}

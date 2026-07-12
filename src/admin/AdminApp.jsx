import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './AuthContext.jsx'
import AdminLayout from './AdminLayout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Submissions from './pages/Submissions.jsx'
import SiteSettings from './pages/SiteSettings.jsx'
import SectionsPage from './pages/SectionsPage.jsx'
import HeroEditor from './pages/HeroEditor.jsx'
import ServicesEditor from './pages/ServicesEditor.jsx'
import ProjectsEditor from './pages/ProjectsEditor.jsx'
import OtherContent from './pages/OtherContent.jsx'
import '../admin/admin.css'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="admin-loading">Chargement…</div>
  if (!user) return <Navigate to="/admin/login" replace />
  return children
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="messages" element={<Submissions />} />
          <Route path="parametres" element={<SiteSettings />} />
          <Route path="sections" element={<SectionsPage />} />
          <Route path="hero" element={<HeroEditor />} />
          <Route path="services" element={<ServicesEditor />} />
          <Route path="projets" element={<ProjectsEditor />} />
          <Route path="contenu" element={<OtherContent />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

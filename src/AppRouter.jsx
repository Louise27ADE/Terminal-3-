import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ContentProvider } from './context/ContentContext.jsx'
import PublicSite from './PublicSite.jsx'
import AdminApp from './admin/AdminApp.jsx'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin/*"
          element={<AdminApp />}
        />
        <Route
          path="/*"
          element={
            <ContentProvider>
              <PublicSite />
            </ContentProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const token = localStorage.getItem('t3_token')
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    if (res.status === 401) throw new Error('Session expirée — reconnectez-vous.')
    throw new Error(data.error || 'Une erreur est survenue')
  }
  return data
}

async function requestSafe(path, options = {}) {
  try {
    return await request(path, options)
  } catch (e) {
    if (e instanceof TypeError) {
      throw new Error('Impossible de joindre le serveur. Lancez « npm run dev » à la racine du projet.')
    }
    throw e
  }
}

export const api = {
  getContent: () => requestSafe('/content'),
  submitContact: (body) => requestSafe('/contact', { method: 'POST', body: JSON.stringify(body) }),

  login: (email, password) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  getMe: () => request('/admin/me'),
  getAdminContent: () => request('/admin/content'),
  updateContent: (key, data) =>
    request(`/admin/content/${key}`, { method: 'PUT', body: JSON.stringify(data) }),
  getSubmissions: (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request(`/admin/submissions${q ? `?${q}` : ''}`)
  },
  getSubmissionStats: () => request('/admin/submissions/stats'),
  updateSubmission: (id, data) =>
    request(`/admin/submissions/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteSubmission: (id) => request(`/admin/submissions/${id}`, { method: 'DELETE' }),
  changePassword: (currentPassword, newPassword) =>
    request('/admin/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  uploadImage: async (file) => {
    const form = new FormData()
    form.append('image', file)
    const token = localStorage.getItem('t3_token')
    const res = await fetch(`${API_BASE}/admin/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Échec de l’upload')
    return data
  },
}

export function setAuthToken(token) {
  if (token) localStorage.setItem('t3_token', token)
  else localStorage.removeItem('t3_token')
}

export function getAuthToken() {
  return localStorage.getItem('t3_token')
}

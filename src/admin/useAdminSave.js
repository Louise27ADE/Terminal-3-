import { useState } from 'react'
import { api, setAuthToken } from '../api/client.js'

export function useAdminSave(key) {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  const save = async (data) => {
    setSaving(true)
    setMessage(null)
    setError(null)
    try {
      const result = await api.updateContent(key, data)
      setMessage('Modifications enregistrées avec succès')
      setTimeout(() => setMessage(null), 4000)
      return result.data
    } catch (e) {
      if (e.message.includes('401') || e.message.includes('Session') || e.message.includes('Authentification')) {
        setAuthToken(null)
        window.location.href = '/admin/login'
      }
      setError(e.message || 'Erreur lors de l’enregistrement')
      return null
    } finally {
      setSaving(false)
    }
  }

  return { save, saving, message, error }
}

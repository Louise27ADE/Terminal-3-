import { createContext, useContext, useEffect, useState } from 'react'
import { api, getAuthToken, setAuthToken } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getAuthToken()
    if (!token) {
      setLoading(false)
      return
    }
    api.getMe()
      .then(({ user: u }) => setUser(u))
      .catch(() => setAuthToken(null))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const { token, user: u } = await api.login(email, password)
    setAuthToken(token)
    setUser(u)
  }

  const logout = () => {
    setAuthToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

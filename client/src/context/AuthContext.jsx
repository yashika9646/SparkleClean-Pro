import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Demo users for mock mode
const DEMO_USERS = [
  { id: '1', name: 'Admin User',    email: 'admin@sparklecleen.ca',   password: 'admin123',   role: 'admin',    phone: '647-708-7173' },
  { id: '2', name: 'Sarah Johnson', email: 'customer@sparklecleen.ca',password: 'customer123',role: 'customer', phone: '416-555-0200' },
  { id: '3', name: 'Mike Chen',     email: 'cleaner@sparklecleen.ca', password: 'cleaner123', role: 'cleaner',  phone: '647-708-7173' },
]

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check persisted session
    try {
      const stored = localStorage.getItem('scp_user')
      if (stored) setUser(JSON.parse(stored))
    } catch {}
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock authentication — replace with real API call
    const found = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('scp_user', JSON.stringify(safeUser))
    return safeUser
  }

  const register = async (data) => {
    // Mock registration
    const newUser = { id: Date.now().toString(), ...data, role: 'customer' }
    const { password: _, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('scp_user', JSON.stringify(safeUser))
    return safeUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('scp_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

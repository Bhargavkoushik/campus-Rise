import { createContext, useContext, useMemo, useState } from 'react'
import { User } from '@/types'
import { api } from '@/api/mockApi'

interface AuthCtx {
  user: User | null
  login: (email: string, password: string, role?: 'student' | 'admin') => Promise<void>
  register: (name: string, email: string, password: string, role?: 'student' | 'admin') => Promise<void>
  logout: () => void
  update: (user: User) => Promise<void>
}

const Ctx = createContext<AuthCtx | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // Do NOT auto-load user from localStorage. Persisted auto-login was removed per product requirement.
  // Start with no user and keep authentication in-memory for the session only.
  const [user, setUser] = useState<User | null>(null)

  const value = useMemo<AuthCtx>(() => ({
    user,
    async login(email, password, role = 'student') {
      const u = await api.login(email, password, role)
      setUser(u)
    },
    async register(name, email, password, role = 'student') {
      const u = await api.register(name, email, password, role)
      setUser(u)
    },
    logout() {
      setUser(null)
    },
    async update(newUser) {
      const u = await api.updateProfile(newUser)
      setUser(u)
    }
  }), [user])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

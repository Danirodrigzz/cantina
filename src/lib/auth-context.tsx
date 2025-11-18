import React, { createContext, useContext, ReactNode } from 'react'
import { useKV } from '@github/spark/hooks'
import type { User } from '@/lib/types'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useKV<User | null>('current-user', null)
  const [users] = useKV<User[]>('users', [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const list = users ?? []

      // Normalize input for comparison
      const normalizedEmail = email.trim().toLowerCase()

      // Dev fallback users (only used when KV is empty)
      const devUsers: User[] = [
        { id: 'u-student', name: 'Estudiante Demo', role: 'student', email: 'estudiante@cantina.ve', studentId: 'S1001' },
        { id: 'u-admin', name: 'Administrador Demo', role: 'admin', email: 'admin@cantina.ve' }
      ]

      const usingDevFallback = (list.length === 0) && (process.env.NODE_ENV === 'development')
      const source = (list.length > 0) ? list : (usingDevFallback ? devUsers : [])

      const foundUser = source.find(u => (u.email ?? '').trim().toLowerCase() === normalizedEmail)

      if (foundUser) {
        // If we're using the local dev fallback, require the shared dev password
        if (usingDevFallback && password !== 'password') {
          return false
        }

        setUser(() => foundUser)
        return true
      }

      return false
    } catch (err) {
      // If something goes wrong reading KV, fail gracefully
      // and avoid throwing so callers can handle the false result.
      // eslint-disable-next-line no-console
      console.error('Auth login error:', err)
      return false
    }
  }

  const logout = () => {
    setUser(() => null)
  }

  return (
    <AuthContext.Provider value={{ 
      user: user ?? null, 
      login, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

import React, { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type UserRole = 'student' | 'admin'

export interface User {
  id: string
  name: string
  role: UserRole
  email?: string
  studentId?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  isAuthenticated: boolean
  isInitializing: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const CURRENT_USER_KEY = 'current-user'

const devUsers: User[] = [
  { id: 'u-student', name: 'Estudiante Demo', role: 'student', email: 'estudiante@cantina.ve', studentId: 'S1001' },
  { id: 'u-admin', name: 'Administrador Demo', role: 'admin', email: 'admin@cantina.ve' }
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const raw = await AsyncStorage.getItem(CURRENT_USER_KEY)
        if (raw) {
          setUser(JSON.parse(raw))
        }
      } catch (err) {
        // ignore
      } finally {
        setIsInitializing(false)
      }
    })()
  }, [])

  const persistUser = async (u: User | null) => {
    try {
      if (u) {
        await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(u))
      } else {
        await AsyncStorage.removeItem(CURRENT_USER_KEY)
      }
    } catch (err) {
      // ignore
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    const normalized = email.trim().toLowerCase()

    // Since original web app used KV, for mobile we provide a dev fallback
    const source = devUsers

    const found = source.find(u => (u.email ?? '').trim().toLowerCase() === normalized)

    if (!found) return false

    // For the dev fallback require password 'password'
    if (password !== 'password') return false

    setUser(found)
    await persistUser(found)
    return true
  }

  const logout = async () => {
    setUser(null)
    await persistUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isInitializing }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

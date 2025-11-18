import React from 'react'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import { LoginPage } from '@/components/LoginPage'
import { StudentDashboard } from '@/components/StudentDashboard'
import { AdminDashboard } from '@/components/AdminDashboard'
import { Toaster } from '@/components/ui/sonner'

function AppContent() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return <LoginPage />
  }

  if (user.role === 'admin') {
    return <AdminDashboard />
  }

  return <StudentDashboard />
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-center" richColors />
    </AuthProvider>
  )
}

export default App
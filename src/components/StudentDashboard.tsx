import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Wallet, ForkKnife, ClockCounterClockwise, User, SignOut } from '@phosphor-icons/react'
import { useAuth } from '@/lib/auth-context'
import { BalanceCard } from './student/BalanceCard'
import { MenuCatalog } from './student/MenuCatalog'
import { TransactionHistory } from './student/TransactionHistory'
import { StudentProfile } from './student/StudentProfile'

export function StudentDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('balance')

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/90 shadow-sm">
        <div className="container mx-auto px-4 py-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <ForkKnife size={20} weight="duotone" className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Cantina Escolar
                </h1>
                <p className="text-sm text-muted-foreground">
                  Hola, {user?.name.split(' ')[0]}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={logout} className="gap-2">
              <SignOut size={18} />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 pb-24 md:pb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="hidden md:grid w-full grid-cols-4 max-w-2xl mx-auto h-12 bg-muted">
            <TabsTrigger value="balance" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Wallet size={18} />
              <span>Saldo</span>
            </TabsTrigger>
            <TabsTrigger value="menu" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <ForkKnife size={18} />
              <span>Menú</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <ClockCounterClockwise size={18} />
              <span>Historial</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <User size={18} />
              <span>Perfil</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="balance" className="space-y-6">
            <BalanceCard />
          </TabsContent>

          <TabsContent value="menu">
            <MenuCatalog />
          </TabsContent>

          <TabsContent value="history">
            <TransactionHistory />
          </TabsContent>

          <TabsContent value="profile">
            <StudentProfile />
          </TabsContent>
        </Tabs>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-card shadow-lg z-50">
        <div className="grid grid-cols-4 h-16">
          <button
            onClick={() => setActiveTab('balance')}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === 'balance'
                ? 'text-primary'
                : 'text-muted-foreground'
            }`}
          >
            <Wallet size={22} weight={activeTab === 'balance' ? 'fill' : 'regular'} />
            <span className="text-xs font-medium">Saldo</span>
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === 'menu'
                ? 'text-primary'
                : 'text-muted-foreground'
            }`}
          >
            <ForkKnife size={22} weight={activeTab === 'menu' ? 'fill' : 'regular'} />
            <span className="text-xs font-medium">Menú</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === 'history'
                ? 'text-primary'
                : 'text-muted-foreground'
            }`}
          >
            <ClockCounterClockwise size={22} weight={activeTab === 'history' ? 'fill' : 'regular'} />
            <span className="text-xs font-medium">Historial</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === 'profile'
                ? 'text-primary'
                : 'text-muted-foreground'
            }`}
          >
            <User size={22} weight={activeTab === 'profile' ? 'fill' : 'regular'} />
            <span className="text-xs font-medium">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

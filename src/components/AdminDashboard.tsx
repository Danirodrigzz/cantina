import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Barcode, Package, ChartLine, SignOut } from '@phosphor-icons/react'
import { useAuth } from '@/lib/auth-context'
import { POSInterface } from './admin/POSInterface'
import { InventoryManagement } from './admin/InventoryManagement'
import { Reports } from './admin/Reports'

export function AdminDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('pos')

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/90 shadow-sm">
        <div className="container mx-auto px-4 py-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Barcode size={20} weight="duotone" className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Panel Administrativo
                </h1>
                <p className="text-sm text-muted-foreground">
                  {user?.name}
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

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto h-12 bg-muted">
            <TabsTrigger value="pos" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Barcode size={18} />
              <span>Punto de Venta</span>
            </TabsTrigger>
            <TabsTrigger value="inventory" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Package size={18} />
              <span>Inventario</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <ChartLine size={18} />
              <span>Reportes</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pos">
            <POSInterface />
          </TabsContent>

          <TabsContent value="inventory">
            <InventoryManagement />
          </TabsContent>

          <TabsContent value="reports">
            <Reports />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

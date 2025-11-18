import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/lib/auth-context'
import { ForkKnife, User, Lock, SignIn, IceCream, Hamburger, Pizza, Cookie, Cake, Popcorn, Coffee } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const success = await login(email, password)

      if (success) {
        toast.success('¡Bienvenido!')
      } else {
        toast.error('Credenciales incorrectas')
      }
    } catch (err) {
      // Handle unexpected errors (e.g., KV access problems)
      // eslint-disable-next-line no-console
      console.error('Login error:', err)
      toast.error('Error al iniciar sesión')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[8%] left-[5%] opacity-8">
          <IceCream size={64} weight="thin" className="text-pink-vibrant subtle-pulse" />
        </div>
        <div className="absolute top-[15%] right-[8%] opacity-10">
          <Hamburger size={56} weight="thin" className="text-orange-bright subtle-pulse" style={{animationDelay: '0.5s'}} />
        </div>
        <div className="absolute top-[25%] left-[15%] opacity-8">
          <Pizza size={52} weight="thin" className="text-red-tomato subtle-pulse" style={{animationDelay: '1s'}} />
        </div>
        <div className="absolute top-[35%] right-[12%] opacity-10">
          <Cookie size={48} weight="thin" className="text-yellow-gold subtle-pulse" style={{animationDelay: '1.5s'}} />
        </div>
        <div className="absolute bottom-[35%] left-[20%] opacity-8">
          <Cake size={60} weight="thin" className="text-purple-soft subtle-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="absolute bottom-[25%] left-[8%] opacity-10">
          <Popcorn size={56} weight="thin" className="text-yellow-bright subtle-pulse" style={{animationDelay: '2.5s'}} />
        </div>
        <div className="absolute bottom-[15%] right-[10%] opacity-8">
          <Coffee size={64} weight="thin" className="text-brown-chocolate subtle-pulse" style={{animationDelay: '3s'}} />
        </div>
        <div className="absolute bottom-[8%] right-[20%] opacity-10">
          <IceCream size={50} weight="thin" className="text-green-mint subtle-pulse" style={{animationDelay: '3.5s'}} />
        </div>
        <div className="absolute top-[45%] left-[6%] opacity-8">
          <Pizza size={46} weight="thin" className="text-orange-warm subtle-pulse" style={{animationDelay: '4s'}} />
        </div>
        <div className="absolute top-[55%] right-[6%] opacity-10">
          <Cookie size={54} weight="thin" className="text-beige subtle-pulse" style={{animationDelay: '4.5s'}} />
        </div>
        <div className="absolute top-[65%] left-[12%] opacity-8">
          <Hamburger size={50} weight="thin" className="text-red-cherry subtle-pulse" style={{animationDelay: '5s'}} />
        </div>
        <div className="absolute top-[12%] left-[35%] opacity-6">
          <Cake size={44} weight="thin" className="text-blue-vivid subtle-pulse" style={{animationDelay: '5.5s'}} />
        </div>
        <div className="absolute bottom-[45%] right-[25%] opacity-7">
          <Popcorn size={48} weight="thin" className="text-accent subtle-pulse" style={{animationDelay: '6s'}} />
        </div>
        <div className="absolute top-[70%] right-[18%] opacity-9">
          <Coffee size={52} weight="thin" className="text-purple-deep subtle-pulse" style={{animationDelay: '6.5s'}} />
        </div>
      </div>

      <Card className="w-full max-w-md shadow-xl border-2 border-border relative z-10 fade-in">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <ForkKnife size={40} weight="duotone" className="text-primary-foreground" />
            </div>
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-foreground">
              Cantina Escolar
            </CardTitle>
            <CardDescription className="text-base mt-2 text-muted-foreground">
              Inicia sesión para continuar
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Correo electrónico</Label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">Contraseña</Label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 pl-10"
                />
              </div>
            </div>
            <Button 
              type="submit" 
              className="w-full h-11 font-medium gap-2 mt-6" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>Iniciando sesión...</>
              ) : (
                <>
                  <SignIn size={20} weight="bold" />
                  Iniciar sesión
                </>
              )}
            </Button>
          </form>
          
          <div className="mt-6 p-4 bg-muted rounded-lg text-sm">
            <p className="font-semibold mb-2 text-foreground">Cuentas de prueba</p>
            <div className="space-y-1.5 text-muted-foreground">
              <p>
                Estudiante: <span className="font-medium text-foreground">estudiante@cantina.ve</span>
              </p>
              <p>
                Administrador: <span className="font-medium text-foreground">admin@cantina.ve</span>
              </p>
              <p className="text-xs mt-2">
                Contraseña: <span className="font-medium text-foreground">password</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { QrCode, IdentificationCard, User as UserIcon } from '@phosphor-icons/react'
import { useAuth } from '@/lib/auth-context'
import { generateQRCodeDataURL } from '@/lib/helpers'

export function StudentProfile() {
  const { user } = useAuth()
  const [qrDataUrl, setQrDataUrl] = useState<string>('')

  useEffect(() => {
    if (user?.qrCode) {
      generateQRCodeDataURL(user.qrCode).then(setQrDataUrl)
    }
  }, [user?.qrCode])

  const initials = user?.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? 'U'

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Información del estudiante</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{user?.name}</h3>
              {user?.grade && (
                <p className="text-muted-foreground">{user.grade}</p>
              )}
              {user?.email && (
                <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <IdentificationCard size={24} weight="duotone" className="text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">ID de estudiante</p>
                <p className="font-mono font-semibold">{user?.studentId}</p>
              </div>
            </div>

            {user?.parentEmail && (
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <UserIcon size={24} weight="duotone" className="text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Contacto del padre</p>
                  <p className="text-sm">{user.parentEmail}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Código QR de pago</CardTitle>
            <QrCode size={24} weight="duotone" className="text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg border-2 border-dashed border-primary/30 flex justify-center">
              {qrDataUrl ? (
                <img 
                  src={qrDataUrl} 
                  alt="QR Code" 
                  className="w-64 h-64"
                />
              ) : (
                <div className="w-64 h-64 flex items-center justify-center bg-muted animate-pulse rounded-lg">
                  <QrCode size={48} className="text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Presenta este código en el punto de venta para realizar pagos rápidos
              </p>
              <Badge variant="outline" className="font-mono">
                {user?.qrCode}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

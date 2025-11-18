import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Wallet, Lightning, TrendUp, TrendDown, ClockCounterClockwise } from '@phosphor-icons/react'
import { formatCurrency, getBalanceStatus, getBalanceColor } from '@/lib/helpers'
import { useAuth } from '@/lib/auth-context'
import { useKV } from '@github/spark/hooks'
import type { StudentBalance, Transaction } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export function BalanceCard() {
  const { user } = useAuth()
  const [balances, setBalances] = useKV<StudentBalance[]>('balances', [])
  const [transactions, setTransactions] = useKV<Transaction[]>('transactions', [])
  const [showRecharge, setShowRecharge] = useState(false)
  const [rechargeAmount, setRechargeAmount] = useState('')

  const balance = (balances ?? []).find(b => b.studentId === user?.studentId)?.balance ?? 0
  const status = getBalanceStatus(balance)
  const colorClass = getBalanceColor(status)
  
  const maxBalance = 500
  const percentage = Math.min((balance / maxBalance) * 100, 100)

  const recentTransactions = (transactions ?? [])
    .filter(t => t.studentId === user?.studentId)
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3)

  const handleRecharge = () => {
    const amount = parseFloat(rechargeAmount)
    if (isNaN(amount) || amount <= 0) {
      toast.error('Ingrese un monto válido')
      return
    }

    const newBalance = balance + amount
    
    setBalances((current) => {
      const balanceList = current ?? []
      const existing = balanceList.find(b => b.studentId === user?.studentId)
      if (existing) {
        return balanceList.map(b => 
          b.studentId === user?.studentId 
            ? { ...b, balance: newBalance, lastUpdated: Date.now() }
            : b
        )
      }
      return [...balanceList, { 
        studentId: user?.studentId!, 
        balance: newBalance, 
        lastUpdated: Date.now() 
      }]
    })

    setTransactions((current) => [
      ...(current ?? []),
      {
        id: `TXN${Date.now()}`,
        studentId: user?.studentId!,
        studentName: user?.name!,
        type: 'recharge',
        amount,
        timestamp: Date.now(),
        balanceBefore: balance,
        balanceAfter: newBalance
      }
    ])

    toast.success(`¡Recarga exitosa! ${formatCurrency(amount)}`)
    setShowRecharge(false)
    setRechargeAmount('')
  }

  return (
    <>
      <Card className="bg-primary text-primary-foreground overflow-hidden relative shadow-lg border-0">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
        
        <CardContent className="p-6 md:p-8 relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Wallet size={20} weight="fill" />
                </div>
                <span className="text-base font-medium opacity-90">Saldo disponible</span>
              </div>
              <div className={`text-5xl md:text-6xl font-bold balance-display mb-2 ${status === 'low' ? 'subtle-float' : ''}`}>
                {formatCurrency(balance)}
              </div>
              {status === 'low' ? (
                <Badge variant="secondary" className="bg-destructive/90 text-white text-sm px-3 py-1 font-medium">
                  Saldo bajo
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-success/90 text-white text-sm px-3 py-1 font-medium">
                  Saldo saludable
                </Badge>
              )}
            </div>
            <Button 
              size="default"
              variant="secondary"
              onClick={() => setShowRecharge(true)}
              className="gap-2 font-medium shadow-sm hover:shadow-md transition-shadow"
            >
              <Lightning weight="fill" size={18} />
              Recargar
            </Button>
          </div>

          <div className="space-y-2.5 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex justify-between text-sm font-medium">
              <span className="flex items-center gap-2">
                Nivel de saldo
              </span>
              <span className="text-base">{percentage.toFixed(0)}%</span>
            </div>
            <Progress value={percentage} className="h-2 bg-white/20" />
          </div>

          {recentTransactions.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-sm font-medium mb-3 flex items-center gap-2 opacity-90">
                <ClockCounterClockwise size={16} weight="bold" />
                Movimientos recientes
              </p>
              <div className="space-y-2">
                {recentTransactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <div className="flex items-center gap-2.5">
                      {t.type === 'recharge' ? (
                        <div className="w-8 h-8 bg-success/80 rounded-lg flex items-center justify-center">
                          <TrendUp size={16} weight="bold" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center">
                          <TrendDown size={16} weight="bold" />
                        </div>
                      )}
                      <span className="text-sm font-medium">
                        {t.type === 'recharge' ? 'Recarga' : 'Compra'}
                      </span>
                    </div>
                    <span className="font-bold text-base">
                      {t.type === 'recharge' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showRecharge} onOpenChange={setShowRecharge}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Lightning weight="fill" className="text-primary" size={24} />
              Recargar Saldo
            </DialogTitle>
            <DialogDescription className="text-base">
              Agrega dinero a tu cuenta para seguir disfrutando
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm font-medium">Monto (Bs.)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={rechargeAmount}
                onChange={(e) => setRechargeAmount(e.target.value)}
                min="0"
                step="0.01"
                className="h-12 text-lg"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[50, 100, 200].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => setRechargeAmount(amount.toString())}
                  className="h-12 text-base font-medium"
                >
                  {formatCurrency(amount)}
                </Button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRecharge(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRecharge} className="gap-2 font-medium">
              <Lightning weight="fill" size={16} />
              Confirmar recarga
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

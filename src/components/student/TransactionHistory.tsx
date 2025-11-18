import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendUp, TrendDown, ShoppingBag } from '@phosphor-icons/react'
import { formatCurrency, formatDate } from '@/lib/helpers'
import { useAuth } from '@/lib/auth-context'
import { useKV } from '@github/spark/hooks'
import type { Transaction } from '@/lib/types'
import { Separator } from '@/components/ui/separator'

export function TransactionHistory() {
  const { user } = useAuth()
  const [transactions] = useKV<Transaction[]>('transactions', [])

  const userTransactions = (transactions ?? [])
    .filter(t => t.studentId === user?.studentId)
    .sort((a, b) => b.timestamp - a.timestamp)

  const groupedByDate = userTransactions.reduce((groups, transaction) => {
    const date = new Date(transaction.timestamp).toLocaleDateString('es-VE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(transaction)
    return groups
  }, {} as Record<string, Transaction[]>)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Historial de transacciones</CardTitle>
        </CardHeader>
        <CardContent>
          {Object.keys(groupedByDate).length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No hay transacciones registradas
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedByDate).map(([date, txns]) => (
                <div key={date}>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                    {date}
                  </h3>
                  <div className="space-y-3">
                    {txns.map((transaction, idx) => (
                      <div key={transaction.id}>
                        <div className="flex items-start gap-4">
                          <div className={`mt-1 p-2 rounded-lg ${
                            transaction.type === 'recharge' 
                              ? 'bg-accent/10 text-accent' 
                              : 'bg-primary/10 text-primary'
                          }`}>
                            {transaction.type === 'recharge' ? (
                              <TrendUp size={20} weight="bold" />
                            ) : (
                              <ShoppingBag size={20} weight="duotone" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold">
                                  {transaction.type === 'recharge' ? 'Recarga de saldo' : 'Compra'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {formatDate(transaction.timestamp)}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className={`text-lg font-bold ${
                                  transaction.type === 'recharge' 
                                    ? 'text-accent' 
                                    : 'text-foreground'
                                }`}>
                                  {transaction.type === 'recharge' ? '+' : '-'}
                                  {formatCurrency(transaction.amount)}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Saldo: {formatCurrency(transaction.balanceAfter)}
                                </p>
                              </div>
                            </div>
                            {transaction.items && transaction.items.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {transaction.items.map((item, i) => (
                                  <p key={i} className="text-sm text-muted-foreground">
                                    {item.quantity}x {item.name} - {formatCurrency(item.price * item.quantity)}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        {idx < txns.length - 1 && <Separator className="mt-3" />}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

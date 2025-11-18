import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChartLine, TrendUp, ShoppingBag, Wallet, CurrencyCircleDollar } from '@phosphor-icons/react'
import { formatCurrency, formatDateShort } from '@/lib/helpers'
import { useKV } from '@github/spark/hooks'
import type { Transaction, Product } from '@/lib/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function Reports() {
  const [transactions] = useKV<Transaction[]>('transactions', [])
  const [products] = useKV<Product[]>('products', [])

  const allTransactions = transactions ?? []
  const purchases = allTransactions.filter(t => t.type === 'purchase')
  const recharges = allTransactions.filter(t => t.type === 'recharge')

  const totalSales = purchases.reduce((sum, t) => sum + t.amount, 0)
  const totalRecharges = recharges.reduce((sum, t) => sum + t.amount, 0)
  const transactionCount = purchases.length

  const productSales: Record<string, { count: number; total: number; name: string }> = {}
  purchases.forEach(purchase => {
    purchase.items?.forEach(item => {
      if (!productSales[item.productId]) {
        productSales[item.productId] = { count: 0, total: 0, name: item.name }
      }
      productSales[item.productId].count += item.quantity
      productSales[item.productId].total += item.price * item.quantity
    })
  })

  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 10)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todaySales = purchases
    .filter(t => t.timestamp >= today.getTime())
    .reduce((sum, t) => sum + t.amount, 0)

  const thisWeekStart = new Date(today)
  thisWeekStart.setDate(today.getDate() - today.getDay())
  const weekSales = purchases
    .filter(t => t.timestamp >= thisWeekStart.getTime())
    .reduce((sum, t) => sum + t.amount, 0)

  const dailySales: Record<string, number> = {}
  purchases.forEach(t => {
    const date = formatDateShort(t.timestamp)
    dailySales[date] = (dailySales[date] || 0) + t.amount
  })

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <CurrencyCircleDollar size={20} weight="duotone" className="text-accent" />
              Ventas totales
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold balance-display">{formatCurrency(totalSales)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {transactionCount} transacciones
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <TrendUp size={20} weight="duotone" className="text-primary" />
              Ventas hoy
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold balance-display">{formatCurrency(todaySales)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Día actual
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <ChartLine size={20} weight="duotone" className="text-secondary-foreground" />
              Ventas semana
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold balance-display">{formatCurrency(weekSales)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Esta semana
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Wallet size={20} weight="duotone" className="text-accent" />
              Recargas totales
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold balance-display">{formatCurrency(totalRecharges)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {recharges.length} recargas
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Productos más vendidos</CardTitle>
            <CardDescription>Ranking por ingresos generados</CardDescription>
          </CardHeader>
          <CardContent>
            {topProducts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No hay ventas registradas
              </div>
            ) : (
              <div className="space-y-3">
                {topProducts.map(([productId, data], index) => (
                  <div key={productId} className="flex items-center gap-3">
                    <Badge variant={index < 3 ? 'default' : 'outline'} className="w-8 h-8 flex items-center justify-center">
                      {index + 1}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{data.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {data.count} unidades vendidas
                      </p>
                    </div>
                    <p className="font-bold text-accent">{formatCurrency(data.total)}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimas transacciones</CardTitle>
            <CardDescription>Historial reciente de compras</CardDescription>
          </CardHeader>
          <CardContent>
            {purchases.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No hay transacciones registradas
              </div>
            ) : (
              <div className="space-y-3">
                {purchases.slice(0, 10).map((transaction) => (
                  <div key={transaction.id} className="flex items-start justify-between gap-3 pb-3 border-b last:border-0">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="mt-1 p-2 rounded-lg bg-primary/10 text-primary">
                        <ShoppingBag size={16} weight="duotone" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{transaction.studentName}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDateShort(transaction.timestamp)}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold">{formatCurrency(transaction.amount)}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ventas por día</CardTitle>
          <CardDescription>Últimos 30 días</CardDescription>
        </CardHeader>
        <CardContent>
          {Object.keys(dailySales).length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No hay datos de ventas
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(dailySales)
                    .sort((a, b) => b[0].localeCompare(a[0]))
                    .slice(0, 30)
                    .map(([date, amount]) => (
                      <TableRow key={date}>
                        <TableCell>{date}</TableCell>
                        <TableCell className="text-right font-semibold">
                          {formatCurrency(amount)}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

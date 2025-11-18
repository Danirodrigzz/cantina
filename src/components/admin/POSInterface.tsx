import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Barcode, MagnifyingGlass, ShoppingCart, Check, X } from '@phosphor-icons/react'
import { formatCurrency, calculateTotal } from '@/lib/helpers'
import { useKV } from '@github/spark/hooks'
import type { User, Product, CartItem, StudentBalance, Transaction } from '@/lib/types'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from '@/components/ui/separator'

export function POSInterface() {
  const [users] = useKV<User[]>('users', [])
  const [products] = useKV<Product[]>('products', [])
  const [balances, setBalances] = useKV<StudentBalance[]>('balances', [])
  const [transactions, setTransactions] = useKV<Transaction[]>('transactions', [])
  
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [showConfirm, setShowConfirm] = useState(false)

  const students = (users ?? []).filter(u => u.role === 'student')
  
  const searchResults = students.filter(s => 
    s.studentId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.qrCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const availableProducts = (products ?? []).filter(p => p.available && p.stock > 0)

  const studentBalance = selectedStudent 
    ? (balances ?? []).find(b => b.studentId === selectedStudent.studentId)?.balance ?? 0
    : 0

  const cartTotal = calculateTotal(cart)

  const handleSelectStudent = (student: User) => {
    setSelectedStudent(student)
    setSearchTerm('')
  }

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id)
    if (existing) {
      if (existing.quantity >= product.stock) {
        toast.error('Stock insuficiente')
        return
      }
      setCart(cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }])
    }
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId))
  }

  const processPurchase = () => {
    if (!selectedStudent || cart.length === 0) return

    if (studentBalance < cartTotal) {
      toast.error('Saldo insuficiente')
      return
    }

    const newBalance = studentBalance - cartTotal

    setBalances((current) => {
      const balanceList = current ?? []
      const existing = balanceList.find(b => b.studentId === selectedStudent.studentId)
      if (existing) {
        return balanceList.map(b =>
          b.studentId === selectedStudent.studentId
            ? { ...b, balance: newBalance, lastUpdated: Date.now() }
            : b
        )
      }
      return [...balanceList, {
        studentId: selectedStudent.studentId!,
        balance: newBalance,
        lastUpdated: Date.now()
      }]
    })

    setTransactions((current) => [
      ...(current ?? []),
      {
        id: `TXN${Date.now()}`,
        studentId: selectedStudent.studentId!,
        studentName: selectedStudent.name,
        type: 'purchase',
        amount: cartTotal,
        items: cart,
        timestamp: Date.now(),
        balanceBefore: studentBalance,
        balanceAfter: newBalance
      }
    ])

    toast.success('Compra procesada exitosamente')
    setCart([])
    setShowConfirm(false)
    setSelectedStudent(null)
  }

  const resetPOS = () => {
    setSelectedStudent(null)
    setCart([])
    setSearchTerm('')
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Buscar estudiante</CardTitle>
            <CardDescription>Escanea el QR o busca por ID/nombre</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="QR, ID o nombre del estudiante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {searchTerm && searchResults.length > 0 && (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {searchResults.map((student) => (
                  <button
                    key={student.id}
                    onClick={() => handleSelectStudent(student)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg border hover:bg-muted transition-colors text-left"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {student.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">{student.name}</p>
                      <p className="text-sm text-muted-foreground">{student.studentId}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {selectedStudent && (
              <div className="p-4 bg-primary/10 rounded-lg border-2 border-primary">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {selectedStudent.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{selectedStudent.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedStudent.studentId}</p>
                      <Badge variant="outline" className="mt-1">
                        Saldo: {formatCurrency(studentBalance)}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={resetPOS}>
                    <X size={20} />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Productos disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {availableProducts.map((product) => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  disabled={!selectedStudent}
                  className="p-4 border rounded-lg hover:bg-muted transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <p className="font-semibold text-sm">{product.name}</p>
                  <p className="text-lg font-bold text-primary mt-1">
                    {formatCurrency(product.price)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Stock: {product.stock}
                  </p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Carrito de compra</CardTitle>
              <ShoppingCart size={24} weight="duotone" className="text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                El carrito está vacío
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} x {formatCurrency(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="font-bold">{formatCurrency(item.price * item.quantity)}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.productId)}
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-2 p-4 bg-muted rounded-lg">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total:</span>
                    <span className="font-bold text-2xl">{formatCurrency(cartTotal)}</span>
                  </div>
                  {selectedStudent && (
                    <>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Saldo actual:</span>
                        <span>{formatCurrency(studentBalance)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold">Saldo restante:</span>
                        <span className={studentBalance - cartTotal < 0 ? 'text-destructive font-bold' : 'font-semibold'}>
                          {formatCurrency(studentBalance - cartTotal)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <Button
                  className="w-full gap-2"
                  size="lg"
                  onClick={() => setShowConfirm(true)}
                  disabled={!selectedStudent || cartTotal > studentBalance}
                >
                  <Check size={20} />
                  Procesar compra
                </Button>

                {selectedStudent && cartTotal > studentBalance && (
                  <p className="text-sm text-destructive text-center">
                    Saldo insuficiente
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar compra</DialogTitle>
            <DialogDescription>
              Verifica los detalles antes de procesar
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {selectedStudent?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{selectedStudent?.name}</p>
                <p className="text-sm text-muted-foreground">{selectedStudent?.studentId}</p>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total a cobrar:</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirm(false)}>
              Cancelar
            </Button>
            <Button onClick={processPurchase}>
              Confirmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

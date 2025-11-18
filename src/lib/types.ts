export type UserRole = 'student' | 'admin'

export interface User {
  id: string
  name: string
  role: UserRole
  email?: string
  studentId?: string
  qrCode?: string
  grade?: string
  parentEmail?: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  stock: number
  available: boolean
}

export interface Transaction {
  id: string
  studentId: string
  studentName: string
  type: 'purchase' | 'recharge'
  amount: number
  items?: CartItem[]
  timestamp: number
  balanceBefore: number
  balanceAfter: number
}

export interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
}

export interface StudentBalance {
  studentId: string
  balance: number
  lastUpdated: number
}

export interface ParentalControls {
  studentId: string
  dailyLimit?: number
  weeklyLimit?: number
  restrictedItems: string[]
  notifications: boolean
}

export interface Order {
  id: string
  studentId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'ready' | 'completed' | 'cancelled'
  timestamp: number
}

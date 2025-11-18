import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Star, Plus, Minus, ForkKnife } from '@phosphor-icons/react'
import { formatCurrency } from '@/lib/helpers'
import { useKV } from '@github/spark/hooks'
import type { Product, CartItem } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

export function MenuCatalog() {
  const [products, setProducts] = useKV<Product[]>('products', [])
  const [favorites, setFavorites] = useKV<string[]>('favorites', [])
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = (products ?? []).filter(p => 
    p.available && 
    p.stock > 0 &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     p.category.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const categories = Array.from(new Set((products ?? []).map(p => p.category)))

  const toggleFavorite = (productId: string) => {
    setFavorites((current) => {
      const favList = current ?? []
      if (favList.includes(productId)) {
        return favList.filter(id => id !== productId)
      }
      return [...favList, productId]
    })
  }

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id)
    if (existing) {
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
    toast.success(`${product.name} agregado al carrito`)
  }

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.productId === productId) {
        const newQuantity = Math.max(0, item.quantity + delta)
        return { ...item, quantity: newQuantity }
      }
      return item
    }).filter(item => item.quantity > 0))
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Input
          placeholder="Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm h-11"
        />
        {cartCount > 0 && (
          <Button className="gap-2 h-11 font-medium">
            <ShoppingCart weight="fill" size={20} />
            {cartCount} items · {formatCurrency(cartTotal)}
          </Button>
        )}
      </div>

      {categories.map(category => {
        const categoryProducts = filteredProducts.filter(p => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <div key={category}>
            <h3 className="text-xl font-bold mb-4 text-foreground">
              {category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryProducts.map(product => {
                const isFavorite = (favorites ?? []).includes(product.id)
                const inCart = cart.find(item => item.productId === product.id)

                return (
                  <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-all border fade-in">
                    <div className="aspect-video bg-muted relative">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ForkKnife size={48} weight="thin" className="text-muted-foreground" />
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant="secondary"
                        className="absolute top-2 right-2 h-9 w-9 p-0 rounded-lg shadow-sm"
                        onClick={() => toggleFavorite(product.id)}
                      >
                        <Star 
                          weight={isFavorite ? "fill" : "regular"} 
                          size={18}
                          className={isFavorite ? "text-accent" : ""}
                        />
                      </Button>
                      {isFavorite && (
                        <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-0.5 rounded text-xs font-medium">
                          Favorito
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <CardTitle className="text-base font-semibold">{product.name}</CardTitle>
                          {product.description && (
                            <CardDescription className="text-sm mt-1">
                              {product.description}
                            </CardDescription>
                          )}
                        </div>
                        <Badge variant="secondary" className="text-base font-bold bg-primary text-primary-foreground px-2.5 py-0.5">
                          {formatCurrency(product.price)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {inCart ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(product.id, -1)}
                              className="h-9 w-9 p-0"
                            >
                              <Minus size={16} weight="bold" />
                            </Button>
                            <span className="font-bold text-lg w-10 text-center">{inCart.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(product.id, 1)}
                              className="h-9 w-9 p-0"
                            >
                              <Plus size={16} weight="bold" />
                            </Button>
                          </div>
                          <span className="text-sm font-semibold text-muted-foreground">
                            {formatCurrency(inCart.price * inCart.quantity)}
                          </span>
                        </div>
                      ) : (
                        <Button
                          className="w-full gap-2 h-10 font-medium"
                          onClick={() => addToCart(product)}
                          disabled={product.stock === 0}
                        >
                          <Plus size={16} weight="bold" />
                          Agregar
                        </Button>
                      )}
                      {product.stock < 10 && product.stock > 0 && (
                        <p className="text-xs text-warning font-medium mt-2">
                          Solo quedan {product.stock}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      })}

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <ForkKnife size={64} weight="thin" className="text-muted-foreground mx-auto mb-4" />
          <p className="text-xl font-semibold text-muted-foreground">
            No encontramos lo que buscas
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Intenta con otra búsqueda
          </p>
        </div>
      )}
    </div>
  )
}

'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Cart, CartItem } from '@/types/shopify'
import * as cartApi from '@/lib/shopify/cart'

interface CartContextType {
  cart: Cart | null
  isLoading: boolean
  addItem: (variantId: string, quantity?: number) => Promise<void>
  updateItemQuantity: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'shopify_cart_id'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const cartId = localStorage.getItem(CART_STORAGE_KEY)
        if (cartId) {
          const loadedCart = await cartApi.getCart(cartId)
          if (loadedCart) {
            setCart(loadedCart)
          } else {
            // Cart expired or invalid, clear storage
            localStorage.removeItem(CART_STORAGE_KEY)
          }
        }
      } catch (error) {
        console.error('Error loading cart:', error)
        localStorage.removeItem(CART_STORAGE_KEY)
      } finally {
        setIsLoading(false)
      }
    }

    loadCart()
  }, [])

  const addItem = useCallback(async (variantId: string, quantity: number = 1) => {
    try {
      setIsLoading(true)
      let updatedCart: Cart

      if (cart?.id) {
        updatedCart = await cartApi.addToCart(cart.id, variantId, quantity)
      } else {
        updatedCart = await cartApi.createCart(variantId, quantity)
        localStorage.setItem(CART_STORAGE_KEY, updatedCart.id!)
      }

      setCart(updatedCart)
    } catch (error) {
      console.error('Error adding item to cart:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [cart])

  const updateItemQuantity = useCallback(async (lineId: string, quantity: number) => {
    if (!cart?.id) return

    try {
      setIsLoading(true)
      const updatedCart = await cartApi.updateCartLines(cart.id, [
        { id: lineId, quantity },
      ])
      setCart(updatedCart)
    } catch (error) {
      console.error('Error updating cart item:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [cart])

  const removeItem = useCallback(async (lineId: string) => {
    if (!cart?.id) return

    try {
      setIsLoading(true)
      const updatedCart = await cartApi.removeFromCart(cart.id, [lineId])
      setCart(updatedCart)
    } catch (error) {
      console.error('Error removing item from cart:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [cart])

  const clearCart = useCallback(() => {
    setCart(null)
    localStorage.removeItem(CART_STORAGE_KEY)
  }, [])

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        addItem,
        updateItemQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

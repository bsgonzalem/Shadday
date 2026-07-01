"use client"

import { createContext, useEffect, useMemo, useState } from "react"
import { Product } from "@/types/product"
import { CartItem } from "@/types/cart-item"
import { getProductPrice } from "@/lib/data/utils/price"

type CartContextType = {
  cartItems: CartItem[]
  cartCount: number
  cartSubtotal: number

  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  updateQuantity: (
    productId: string,
    quantity: number
  ) => void
}

export const CartContext = createContext<CartContextType | null>(null)

type CartProviderProps = {
  children: React.ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    const storedCart = localStorage.getItem("cart")

    if (storedCart) {
      setCartItems(JSON.parse(storedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product: Product) => {
    const existingItem = cartItems.find(
      (item) => item.product.id === product.id
    )

    if (!existingItem) {
      setCartItems([
        ...cartItems,
        {
          product,
          quantity: 1,
        },
      ])
      return
    }

    setCartItems(
      cartItems.map((item) =>
        item.product.id === product.id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      )
    )
  }

  const removeFromCart = (productId: string) => {
    setCartItems(
      cartItems.filter(
        (item) => item.product.id !== productId
      )
    )
  }

  const clearCart = () => {
    setCartItems([])
  }

  const updateQuantity = (
    productId: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems(
      cartItems.map((item) =>
        item.product.id === productId
          ? {
            ...item,
            quantity,
          }
          : item
      )
    )
  }

  const cartCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    )
  }, [cartItems])

  const cartSubtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return (
        total +
        getProductPrice(
          item.product.price,
          item.product.discountPrice
        ) *
        item.quantity
      )
    }, 0)
  }, [cartItems])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
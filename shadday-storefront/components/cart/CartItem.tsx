"use client"

import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"

import { CartItem as CartItemType } from "@/types/cart-item"
import { useCart } from "@/hooks/useCart"

import {
  getProductPrice,
  formatPrice,
} from "@/lib/data/utils/price"

type CartItemProps = {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const {
    updateQuantity,
    removeFromCart,
  } = useCart()

  const unitPrice = getProductPrice(
    item.product.price,
    item.product.discountPrice
  )

  const subtotal = unitPrice * item.quantity

  return (
    <article className="flex flex-col gap-6 border-b border-neutral-200 py-6 sm:flex-row">

      <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-neutral-100">
        <Image
          src={item.product.imageUrl}
          alt={item.product.title}
          fill
          className="object-contain p-2"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6">

        <div>

          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            {item.product.brand}
          </p>

          <h3 className="mt-1 text-lg font-semibold text-neutral-900">
            {item.product.title}
          </h3>

          <div className="mt-3">

            {item.product.discountPrice ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-400 line-through">
                  {formatPrice(item.product.price)}
                </span>

                <span className="text-lg font-semibold text-[#2f3f16]">
                  {formatPrice(item.product.discountPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-semibold text-neutral-900">
                {formatPrice(item.product.price)}
              </span>
            )}

            <p className="mt-2 text-sm text-neutral-500">
              Subtotal: {formatPrice(subtotal)}
            </p>

          </div>

        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center rounded-full border border-neutral-300">

            <button
              onClick={() =>
                updateQuantity(
                  item.product.id,
                  item.quantity - 1
                )
              }
              className="rounded-l-full p-2 transition hover:bg-neutral-100"
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="min-w-10 text-center text-sm font-semibold">
              {item.quantity}
            </span>

            <button
              onClick={() =>
                updateQuantity(
                  item.product.id,
                  item.quantity + 1
                )
              }
              className="rounded-r-full p-2 transition hover:bg-neutral-100"
            >
              <Plus className="h-4 w-4" />
            </button>

          </div>

          <button
            onClick={() =>
              removeFromCart(item.product.id)
            }
            className="flex items-center gap-2 text-sm text-red-600 transition hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Eliminar
          </button>

        </div>

      </div>

    </article>
  )
}
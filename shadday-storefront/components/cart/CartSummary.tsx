"use client"

import { useCart } from "@/hooks/useCart"
import { formatPrice } from "@/lib/data/utils/price"

export default function CartSummary() {
  const {
    cartCount,
    cartSubtotal,
    clearCart,
  } = useCart()

  return (
    <aside className="sticky top-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

      <h2 className="text-xl font-semibold">
        Resumen de compra
      </h2>

      <p className="mt-2 text-sm text-neutral-500">
        Revisa el resumen antes de finalizar tu compra.
      </p>

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between">
          <span className="text-neutral-600">
            Productos
          </span>

          <span className="font-medium">
            {cartCount}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-neutral-600">
            Subtotal
          </span>

          <span className="font-medium">
            {formatPrice(cartSubtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-neutral-600">
            Envío
          </span>

          <span className="font-medium text-[#2f3f16]">
            Gratis
          </span>
        </div>

        <hr />

        <div className="flex items-center justify-between">

          <span className="text-lg font-semibold">
            Total
          </span>

          <span className="text-2xl font-bold text-[#2f3f16]">
            {formatPrice(cartSubtotal)}
          </span>

        </div>

      </div>

      <button
        className="mt-8 w-full rounded-full bg-[#2f3f16] py-3 font-medium text-white transition hover:opacity-90"
      >
        Finalizar compra
      </button>

      <button
        onClick={clearCart}
        className="mt-3 w-full rounded-full border border-neutral-300 py-3 font-medium transition hover:bg-neutral-100"
      >
        Vaciar carrito
      </button>

    </aside>
  )
}
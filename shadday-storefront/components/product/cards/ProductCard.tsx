"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { formatPrice } from "@/lib/data/utils/price"
import { Product } from "@/types/product"
import { useCart } from "@/hooks/useCart"

type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)

    setAdded(true)

    setTimeout(() => {
      setAdded(false)
    }, 1000)
  }

  return (
    <article
      className="
        group
        flex
        h-full
        flex-col
        rounded-2xl
        border
        border-neutral-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      <Link
        href={`/productos/${product.handle}`}
        className="flex flex-1 flex-col"
      >
        {/* Imagen */}
        <div className="mb-4 overflow-hidden rounded-xl bg-neutral-100">
          {product.imageUrl ? (
            <div className="relative aspect-square">
              <Image
                src={product.imageUrl}
                alt={product.title}
                fill
                className="
                  object-contain
                  p-3
                  transition-transform
                  duration-500
                  group-hover:scale-110
                "
              />
            </div>
          ) : (
            <div className="flex aspect-square items-center justify-center">
              <span className="text-sm text-neutral-500">
                Imagen
              </span>
            </div>
          )}
        </div>

        {/* Información */}
        <div className="flex flex-1 flex-col">
          <h2
            className="
              text-lg
              font-semibold
              text-neutral-900
              transition-colors
              duration-300
              group-hover:text-[#2f3f16]
            "
          >
            {product.title}
          </h2>

          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-neutral-500">
            {product.brand}
          </p>

          {/* Espacio reservado para el badge */}
          <div className="mt-3 h-8">
            {product.discountPrice && (
              <span className="inline-block rounded-full bg-[#efe2b8] px-3 py-1 text-xs font-semibold text-[#2f3f16]">
                Descuento
              </span>
            )}
          </div>

          {/* Espacio reservado para el precio */}
          <div className="mt-2 h-12">
            {product.discountPrice ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-400 line-through">
                  {formatPrice(product.price)}
                </span>

                <span className="text-lg font-semibold text-[#2f3f16]">
                  {formatPrice(product.discountPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-semibold text-neutral-900">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Botón */}
      <button
        onClick={handleAddToCart}
        className={`
          mt-6
          w-full
          rounded-full
          px-4
          py-3
          text-sm
          font-medium
          text-white
          transition-all
          duration-300
          active:scale-[0.98]
          ${
            added
              ? "bg-[#2f3f16]"
              : "bg-neutral-900 hover:bg-[#2f3f16]"
          }
        `}
      >
        {added ? "✓ Agregado" : "Agregar al carrito"}
      </button>
    </article>
  )
}
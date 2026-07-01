"use client"
import Image from "next/image"
import { Product } from "@/types/product"
import { useCart } from "@/hooks/useCart"
import { formatPrice } from "@/lib/data/utils/price"
type ProductDetailsProps = {
  product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart } = useCart()
  return (
    <section className="py-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1 rounded-2xl bg-neutral-100 p-6">
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={600}
            height={600}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="flex-1">
          <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
            {product.brand}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-neutral-900">
            {product.title}
          </h1>

          <div className="mt-4">
            {product.discountPrice ? (
              <div className="flex items-center gap-3">
                <span className="text-lg text-neutral-400 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="text-2xl font-semibold text-[#2f3f16]">
                  {formatPrice(product.discountPrice)}
                </span>
              </div>
            ) : (
              <p className="text-2xl font-semibold text-neutral-900">
                {formatPrice(product.price)}
              </p>
            )}
          </div>

          <p className="mt-6 text-base leading-7 text-neutral-600">
            {product.description}
          </p>

          <button className="mt-8 w-full rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white" onClick={() => addToCart(product)} >
            Agregar al carrito
          </button>
        </div>
      </div>
    </section>
  )
}
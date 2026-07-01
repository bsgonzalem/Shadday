import Image from "next/image"
import Link from "next/link"

import { formatPrice } from "@/lib/data/utils/price"
import { Product } from "@/types/product"

type SearchItemProps = {
  product: Product
  onSelect: () => void
  isSelected: boolean
}

export default function SearchItem({
  product,
  onSelect,
  isSelected,
}: SearchItemProps) {
  return (
    <Link
      href={`/productos/${product.handle}`}
      onClick={onSelect}
      className={`
        group
        flex
        items-center
        gap-4
        border-b
        border-neutral-100
        p-3
        transition-all
        duration-200
        last:border-none

        ${
          isSelected
            ? "bg-[#f3f8ea]"
            : "hover:bg-neutral-50"
        }
      `}
    >
      {/* Imagen */}
      <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-neutral-100">

        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="
            object-contain
            p-2
            transition-transform
            duration-300
            group-hover:scale-110
          "
        />

      </div>

      {/* Información */}
      <div className="min-w-0 flex-1">

        <h3
          className={`
            truncate
            font-medium
            transition-colors
            duration-200

            ${
              isSelected
                ? "text-[#2f3f16]"
                : "text-neutral-900 group-hover:text-[#2f3f16]"
            }
          `}
        >
          {product.title}
        </h3>

        <p className="mt-1 text-sm text-neutral-500">
          {product.brand}
        </p>

      </div>

      {/* Precio */}
      <div className="text-right">

        {product.discountPrice ? (
          <>
            <p className="text-xs text-neutral-400 line-through">
              {formatPrice(product.price)}
            </p>

            <p className="font-semibold text-[#2f3f16]">
              {formatPrice(product.discountPrice)}
            </p>
          </>
        ) : (
          <p className="font-semibold text-neutral-900">
            {formatPrice(product.price)}
          </p>
        )}

      </div>
    </Link>
  )
}
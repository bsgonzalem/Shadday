import { useEffect, useRef } from "react"

import { Product } from "@/types/product"

import SearchItem from "./SearchItem"

type SearchResultsProps = {
  products: Product[]
  onSelect: () => void
  selectedIndex: number
}

export default function SearchResults({
  products,
  onSelect,
  selectedIndex,
}: SearchResultsProps) {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (selectedIndex < 0) return

    itemsRef.current[selectedIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    })
  }, [selectedIndex])

  return (
    <div
      className="
        absolute
        left-0
        right-0
        top-full
        z-50
        mt-2
        max-h-96
        overflow-y-auto
        rounded-2xl
        border
        border-neutral-200
        bg-white
        shadow-xl
      "
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          ref={(element) => {
            itemsRef.current[index] = element
          }}
        >
          <SearchItem
            product={product}
            onSelect={onSelect}
            isSelected={selectedIndex === index}
          />
        </div>
      ))}
    </div>
  )
}
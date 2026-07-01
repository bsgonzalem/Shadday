import { useMemo } from "react"

import { products } from "@/lib/data/products"

export function useSearch(query: string) {
  const results = useMemo(() => {
    const search = query.trim().toLowerCase()

    if (!search) {
      return []
    }

    return products.filter((product) => {
      return (
        product.title.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        product.keywords.some((keyword) =>
          keyword.toLowerCase().includes(search)
        )
      )
    })
  }, [query])

  return {
    results,
  }
}
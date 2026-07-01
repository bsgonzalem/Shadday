export type Product = {
  id: string
  title: string
  handle: string
  brand: string
  price: number
  discountPrice?: number
  description: string
  imageUrl: string
  category: string
  badge?: string
  keywords: string[]
}
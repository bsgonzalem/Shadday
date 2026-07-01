import ProductDetails from "@/components/product/ProductDetails"
import Container from "@/components/ui/Container"

import { products } from "@/lib/data/products"

type ProductPageProps = {
  params: Promise<{
    handle: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params

  const product = products.find((product) => product.handle === handle)

  if (!product) {
    return (
      <Container>
        <h1>Producto no encontrado</h1>
      </Container>
    )
  }

  return (
    <Container>
      <ProductDetails product={product} />
    </Container>
  )
}
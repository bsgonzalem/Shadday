import ProductGrid from "../product/grids/ProductGrid"
import { products } from "@/lib/data/products"

export default function PromoCards() {
  const promoProducts = products.filter((product) => product.discountPrice)
  return (
    <section className="py-8">
      <h2 className="mb-6 text-3xl font-semibold">
        Productos con descuentos imperdibles
      </h2>

      <ProductGrid productsGrid={promoProducts} />
    </section>
  )
}
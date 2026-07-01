import ProductGrid from "@/components/product/grids/ProductGrid"
import Container from "@/components/ui/Container"
import ProductFilters from "@/components/product/filters/ProductFilters"
import { products } from "@/lib/data/products"
import { featuredCategories } from "@/lib/data/featured-categories"

type CategoryPageProps = {
  params: Promise<{
    handle: string
  }>
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { handle } = await params

  const categoryProducts = products.filter(
    (product) => product.category === handle
  )

  const category = featuredCategories.find(
    (category) => category.link === `/categorias/${handle}`
  )

  if (categoryProducts.length === 0 || !category) {
    return (
      <Container>
        <main className="py-8">
          <h1 className="text-3xl font-semibold">
            Categoría no encontrada
          </h1>
          <p className="mt-2 text-neutral-600">
            La categoría que buscas no existe.
          </p>
        </main>
      </Container>
    )
  }

  return (
    <main className="py-8">
      <Container>
        <h1 className="text-3xl font-semibold">
          {category.title}
        </h1>

        <p className="mt-2 text-neutral-600">
          Explora todos los productos disponibles en esta categoría.
        </p>

        <ProductFilters />

        <ProductGrid productsGrid={categoryProducts} />
      </Container>
    </main>
  )
}
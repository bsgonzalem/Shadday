import ProductGrid from "@/components/product/grids/ProductGrid"
import Container from "@/components/ui/Container"
import ProductFilters from "@/components/product/filters/ProductFilters"
import { products } from "@/lib/data/products"

export default function ProductsPage() {


    return (
        <main className="py-8">
            <Container>
                <h1 className="text-3xl font-semibold">Productos</h1>
                <p className="mt-2 text-neutral-600"> Explora nuestro catálogo y todos nuestros productos disponibles </p>
                <ProductFilters></ProductFilters>
                <ProductGrid productsGrid={products} />
            </Container>

        </main>
    )

}
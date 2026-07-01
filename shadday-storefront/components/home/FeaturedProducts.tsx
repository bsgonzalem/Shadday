import ProductGrid from "../product/grids/ProductGrid"
import { products } from "@/lib/data/products"
export default function FeaturedProducts() {
    return (
        <main>
            <h1 className="text-3xl font-semibold" >Productos destacados</h1>
            <ProductGrid productsGrid={products} />
        </main>
    )
}
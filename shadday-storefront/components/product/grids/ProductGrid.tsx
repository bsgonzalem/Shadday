import ProductCard from "../cards/ProductCard"
import { Product } from "@/types/product"

type ProductGridProps = {
    productsGrid: Product[]
}

export default function ProductGrid({ productsGrid }: ProductGridProps) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productsGrid.map((product) => (
                <ProductCard key = {product.id} product = {product}/>
            ))}
        </div>
    )
}
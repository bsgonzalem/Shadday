import Link from "next/link"
import { ShoppingCart } from "lucide-react"

export default function EmptyCart() {
    return (
        <section className="flex flex-col items-center justify-center py-24 text-center">
            <ShoppingCart className="mb-6 h-16 w-16 text-neutral-400" />

            <h2 className="text-2xl font-semibold">
                Tu carrito está vacío
            </h2>

            <p className="mt-3 text-neutral-500">
                Agrega algunos productos para comenzar tu compra.
            </p>

            <Link
                href="/productos"
                className="mt-8 rounded-full bg-[#2f3f16] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
                Explorar productos
            </Link>
        </section>
    )
}
"use client"

import { useCart } from "@/hooks/useCart"
import CartItem from "./CartItem"

export default function CartList() {
    const { cartItems } = useCart()

    return (
        <section>

            <h1 className="mb-8 text-3xl font-semibold">
                Mi carrito
            </h1>

            <div className="divide-y divide-neutral-200">

                {cartItems.map((item) => (
                    <CartItem
                        key={item.product.id}
                        item={item}
                    />
                ))}

            </div>

        </section>
    )
}
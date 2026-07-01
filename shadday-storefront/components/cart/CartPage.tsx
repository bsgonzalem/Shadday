"use client"

import { useCart } from "@/hooks/useCart"

import CartList from "./CartList"
import CartSummary from "./CartSummary"
import EmptyCart from "./EmptyCart"

export default function CartPage() {
    const { cartItems } = useCart()

    if (cartItems.length === 0) {
        return <EmptyCart />
    }

    return (
        <section className="grid gap-10 lg:grid-cols-[2fr_1fr]">

            <CartList />

            <CartSummary />

        </section>
    )
}
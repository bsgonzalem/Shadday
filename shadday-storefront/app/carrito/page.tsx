import Container from "@/components/ui/Container"
import CartPage from "@/components/cart/CartPage"

export default function Page() {
    return (
        <main className="py-10">
            <Container>
                <CartPage />
            </Container>
        </main>
    )
}
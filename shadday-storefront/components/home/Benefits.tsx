import { Truck, ShieldCheck, Leaf, MessageCircle, TruckIcon } from "lucide-react"
const benefits = [
    {
        "id": 1,
        title: "Envíos a todo el país",
        description: "Recibe cada uno de tus productos de forma segura.",
        Icon: Truck,
    },
    {
        id: "2",
        title: "Pagos seguros",
        description: "Compra con confianza.",
        Icon: ShieldCheck,
    },
    {
        id: "3",
        title: "Productos seleccionados",
        description: "Naturales, esotéricos y espirituales.",
        Icon: Leaf,
    },
    {
        id: "4",
        title: "Atención personalizada",
        description: "Te brindamos asesoria personalizada.",
        Icon: MessageCircle,
    },
]

export default function Benefits() {
    return (
        <section className="py-2">
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map((benefit) => (
                    <article key={benefit.id} className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#efe2b8] text-xl">
                            <benefit.Icon />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-neutral-900">
                                {benefit.title}
                            </h3>
                            <p className="text-sm text-neutral-500">
                                {benefit.description}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
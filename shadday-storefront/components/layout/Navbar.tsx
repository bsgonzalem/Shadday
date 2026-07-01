"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"

import Container from "@/components/ui/Container"
import SearchBar from "./SearchBar"
import { useCart } from "@/hooks/useCart"

export default function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">

      <Container>
        
        {/* Primera fila */}
        <div className="flex h-20 items-center gap-8">

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/logo/shadday-logo2.png"
              alt="Shadday"
              width={160}
              height={60}
              priority
              className="h-14 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
            />
          </Link>

          {/* Buscador */}
          <div className="flex-1">
            <SearchBar />
          </div>

          {/* Acciones */}
          <ul className="flex shrink-0 items-center gap-6 text-sm font-medium">

            <li>
              <Link
                href="/cuenta"
                className="transition-colors hover:text-[#2f3f16]"
              >
                Cuenta
              </Link>
            </li>

            <li>
              <Link
                href="/carrito"
                className="group relative flex items-center gap-2 transition-colors hover:text-[#2f3f16]"
              >

                <div className="relative">

                  <ShoppingCart className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />

                  {cartCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8B6F47] px-1 text-[10px] font-semibold text-white">
                      {cartCount}
                    </span>
                  )}

                </div>

                <span>Carrito</span>

              </Link>
            </li>

          </ul>

        </div>

        {/* Segunda fila */}
        <div className="border-t border-neutral-100">

          <ul className="flex h-12 items-center gap-8 text-sm font-medium">

            <li>
              <Link
                href="/categorias/productos-naturales"
                className="transition-colors hover:text-[#2f3f16]"
              >
                Productos Naturales
              </Link>
            </li>

            <li>
              <Link
                href="/categorias/productos-catolicos"
                className="transition-colors hover:text-[#2f3f16]"
              >
                Productos Católicos
              </Link>
            </li>

            <li>
              <Link
                href="/categorias/productos-esotericos"
                className="transition-colors hover:text-[#2f3f16]"
              >
                Productos Esotéricos
              </Link>
            </li>

            <li>
              <Link
                href="/categorias/aromas-y-esencias"
                className="transition-colors hover:text-[#2f3f16]"
              >
                Aromas y Esencias
              </Link>
            </li>

          </ul>

        </div>

      </Container>

    </nav>
  )
}
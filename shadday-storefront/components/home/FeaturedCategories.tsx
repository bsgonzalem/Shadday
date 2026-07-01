import Link from "next/link"
import Image from "next/image"
import { featuredCategories } from "@/lib/data/featured-categories"

export default function FeaturedCategories() {
  return (
    <section className="py-6">
      <ul className="flex flex-wrap items-start justify-center gap-8 py-8">
        {featuredCategories.map((category) => (
          <li key={category.id}>
            <Link
              href={category.link}
              className="group flex flex-col items-center gap-3"
            >
              <div className="relative h-46 w-46 overflow-hidden rounded-full transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                <Image
                  src={category.imageUrl}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <p className="max-w-28 text-center text-sm font-medium text-neutral-800 transition-colors duration-300 group-hover:text-[#2f3f16]">
                {category.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { Hero } from "@/types/hero"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import Image from "next/image"
import Link from "next/link"

export type HeroSectionProps = {
    heroes: Hero[]
}


export default function HeroSection({ heroes }: HeroSectionProps) {
    return (
        <section className="">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000 }}
                loop
            >
                {heroes.map((hero) => (
                    <SwiperSlide key={hero.id}>
                        <div className="relative h-[520px] overflow-hidden rounded-3xl">
                            <Link href={hero.link}>
                                <Image
                                    src={hero.imageUrl}
                                    alt={hero.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </Link>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}
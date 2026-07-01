import HeroSection from "@/components/home/HeroSection"
import { heroes } from "@/lib/data/heroes"
import FeaturedCategories from "@/components/home/FeaturedCategories"
import FeaturedProducts from "@/components/home/FeaturedProducts"
import PromoCards from "@/components/home/PromoCards"
import Container from "@/components/ui/Container"
import Benefits from "@/components/home/Benefits"
export default function HomePage() {
  return (
    <main>
      <Container>

        <HeroSection heroes={heroes} />
        <Benefits></Benefits>
        <FeaturedCategories />
        <PromoCards />
        <FeaturedProducts />

      </Container>
    </main>
  )
}
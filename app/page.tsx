// app/page.tsx
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import About from "@/components/About"
import Portfolio from "@/components/Portfolio"
import Contact from "@/components/Contact"
import FeaturedWork from "@/components/FeaturedWork"
import Integrations from "@/components/Integrations"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork />
      <Integrations />

      <Contact />
    </>
  )
}

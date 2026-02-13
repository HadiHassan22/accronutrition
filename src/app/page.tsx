import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import LifestylePreview from '@/components/LifestylePreview'
import About from '@/components/About'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <LifestylePreview />
      <About />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}

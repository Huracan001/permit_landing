import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Metrics from '@/components/Metrics'
import ProductExplanation from '@/components/ProductExplanation'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Metrics />
      <ProductExplanation />
      <CTA />
      <Footer />
    </main>
  )
}

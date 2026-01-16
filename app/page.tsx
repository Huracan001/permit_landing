import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Metrics from '@/components/Metrics'
import ProductExplanation from '@/components/ProductExplanation'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import Starfield from '@/components/Starfield'

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Fixed starfield background for entire page */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <Starfield />
      </div>
      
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

'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

// Dynamic import to avoid SSR issues with Three.js
const Globe3D = dynamic(() => import('./Globe3D'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-copper-100 animate-pulse">Loading Globe...</div>
    </div>
  )
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Dark gradient background with subtle grid texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-100 via-dark-50 to-dark-100">
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        {/* Dot texture */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Headline and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-white">Real-time</span>
              <br />
              <span className="gradient-text">Construction Permits</span>
              <br />
              <span className="text-white">with Premium Exclusivity</span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Transform fragmented public construction permit data into actionable opportunities. 
              Premium territory locks provide exclusive access to high-value leads.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-copper-100 to-bronze-100 text-white font-semibold rounded-xl hover:from-copper-200 hover:to-bronze-200 transition-all copper-glow-hover"
              >
                Get Started
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-copper-100/50 text-white font-semibold rounded-xl hover:border-copper-100 transition-all glass-effect"
              >
                Learn More
              </motion.a>
            </div>
          </motion.div>

          {/* Right side - 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:flex lg:justify-end"
          >
            <div className="relative w-full max-w-2xl aspect-square">
              {/* Globe container with glass effect border */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <Globe3D />
              </div>
              
              {/* Country labels */}
              <div className="absolute bottom-4 left-4 glass-effect rounded-lg p-3 border border-white/10">
                <div className="text-xs text-white/60 mb-2">Active Markets</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-copper-100/20 rounded text-xs text-copper-50">USA</span>
                  <span className="px-2 py-1 bg-copper-100/20 rounded text-xs text-copper-50">UK</span>
                  <span className="px-2 py-1 bg-copper-100/20 rounded text-xs text-copper-50">UAE</span>
                  <span className="px-2 py-1 bg-copper-100/20 rounded text-xs text-copper-50">Canada</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

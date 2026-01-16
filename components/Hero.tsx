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
      {/* Dark gradient overlay (stars are in main page background) */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-100/80 via-dark-50/60 to-dark-100/80">
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center space-y-8">
          {/* Product Visualization Placeholder - First thing you see */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-4xl"
          >
            <div className="glass-effect rounded-2xl p-12 border border-white/10 copper-glow">
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl mb-4">🏗️</div>
                  <p className="text-white/50 text-sm">
                    Product Visualization Placeholder
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons - Below the placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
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
          </motion.div>

          {/* 3D Globe - Below buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-full max-w-2xl aspect-square mt-8"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}

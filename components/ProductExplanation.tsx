'use client'

import { motion } from 'framer-motion'

export default function ProductExplanation() {
  return (
    <section id="about" className="py-32 px-6 lg:px-8 relative bg-dark-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Construction Opportunity
              <br />
              <span className="gradient-text">Intelligence Platform</span>
            </h2>
            <p className="text-xl text-white/70 leading-relaxed">
              PermitIQX transforms fragmented public construction permit data into 
              actionable business opportunities. Our platform aggregates permit data 
              from multiple sources, processes it with AI-powered analysis, and delivers 
              it to you in real-time.
            </p>
            <p className="text-lg text-white/60 leading-relaxed">
              With premium territory locks, you can secure exclusive access to 
              high-value leads in your target markets. Whether you're a contractor, 
              supplier, or service provider, PermitIQX gives you the intelligence edge 
              to win more business.
            </p>
            <div className="pt-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-gradient-to-r from-copper-100 to-bronze-100 text-white font-semibold rounded-xl hover:from-copper-200 hover:to-bronze-200 transition-all copper-glow-hover"
              >
                Explore Platform
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Placeholder for product visualization */}
            <div className="glass-effect rounded-2xl p-12 border border-white/10 copper-glow">
              <div className="aspect-square flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl mb-4">🏗️</div>
                  <p className="text-white/50 text-sm">
                    Product Visualization Placeholder
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-effect rounded-2xl p-12 md:p-16 border border-white/10 copper-glow text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your
            <br />
            <span className="gradient-text">Construction Business?</span>
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Join leading contractors and suppliers who use PermitIQX to discover 
            and secure exclusive construction opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-copper-100 to-bronze-100 text-white font-semibold rounded-xl hover:from-copper-200 hover:to-bronze-200 transition-all copper-glow-hover text-lg"
            >
              Get Started Now
            </motion.a>
            <motion.a
              href="#features"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 border-2 border-copper-100/50 text-white font-semibold rounded-xl hover:border-copper-100 transition-all glass-effect text-lg"
            >
              View Features
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

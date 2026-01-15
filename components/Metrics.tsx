'use client'

import { motion } from 'framer-motion'

const metrics = [
  {
    value: '9+',
    label: 'US Cities Covered',
    description: 'Active monitoring across major metropolitan areas',
  },
  {
    value: '$400B+',
    label: 'US Renovation Market',
    description: 'Total addressable market opportunity',
  },
  {
    value: '70+',
    label: 'UK Opportunities/Week',
    description: 'Weekly contract tenders delivered',
  },
  {
    value: '285k+',
    label: 'Ontario Records',
    description: 'Comprehensive database coverage',
  },
]

export default function Metrics() {
  return (
    <section className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            By The <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Real data, real opportunities, real results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-xl p-8 border border-white/10 hover:border-copper-100/30 transition-all copper-glow-hover text-center"
            >
              <div className="text-5xl md:text-6xl font-bold gradient-text mb-4">
                {metric.value}
              </div>
              <div className="text-xl font-semibold text-white mb-2">
                {metric.label}
              </div>
              <div className="text-sm text-white/60">
                {metric.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

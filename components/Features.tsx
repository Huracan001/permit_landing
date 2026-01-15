'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: '📊',
    title: 'Real-time Data',
    description: 'Access live construction permit data as it becomes available from public sources.',
  },
  {
    icon: '🔒',
    title: 'Premium Exclusivity',
    description: 'Territory locks ensure exclusive access to high-value opportunities in your market.',
  },
  {
    icon: '🎯',
    title: 'Targeted Leads',
    description: 'Filter and prioritize leads based on project value, type, and location.',
  },
  {
    icon: '📈',
    title: 'Market Intelligence',
    description: 'Analytics and insights to understand construction trends and opportunities.',
  },
  {
    icon: '⚡',
    title: 'Fast Integration',
    description: 'API-first architecture for seamless integration with your existing workflows.',
  },
  {
    icon: '🌍',
    title: 'Multi-Market',
    description: 'Coverage across US cities, Canada, and UK contract tenders.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Everything you need to transform construction data into business opportunities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-effect rounded-xl p-8 border border-white/10 hover:border-copper-100/30 transition-all copper-glow-hover"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

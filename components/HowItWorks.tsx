'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Data Collection',
    description: 'Automated collection of construction permit data from public sources across multiple markets.',
  },
  {
    number: '02',
    title: 'Processing & Analysis',
    description: 'AI-powered processing to categorize, value, and prioritize opportunities based on your criteria.',
  },
  {
    number: '03',
    title: 'Territory Lock',
    description: 'Secure exclusive access to premium territories with territory lock functionality.',
  },
  {
    number: '04',
    title: 'Delivery & Integration',
    description: 'Receive real-time notifications and integrate via API into your existing workflow.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 lg:px-8 relative bg-dark-50/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            A simple process to unlock construction opportunities
          </p>
        </motion.div>

        {/* Horizontal Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-copper-100/20 via-bronze-100/20 to-transparent transform -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="glass-effect rounded-xl p-8 border border-white/10 hover:border-copper-100/30 transition-all copper-glow-hover h-full">
                  <div className="text-copper-100 text-5xl font-bold mb-4 opacity-50">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

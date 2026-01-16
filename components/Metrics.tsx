'use client'

import { motion } from 'framer-motion'

const stats = [
  {
    value: '$400B',
    suffix: '+',
    label: 'US Renovation Market',
    description: 'Total addressable market opportunity',
    position: { top: '5%', left: '15%' },
    delay: 0,
  },
  {
    value: '15K',
    suffix: '+',
    label: 'Active Permits',
    description: 'No. of permits tracked monthly',
    position: { top: '20%', right: '20%' },
    delay: 0.2,
  },
  {
    value: '9',
    suffix: '+',
    label: 'US Cities Covered',
    description: 'Major metropolitan areas monitored',
    position: { top: '45%', left: '10%' },
    delay: 0.4,
  },
  {
    value: '24',
    suffix: 'h',
    label: 'Data Refresh',
    description: 'Real-time permit updates',
    position: { top: '65%', right: '15%' },
    delay: 0.6,
  },
]

// Connection points for the network lines
const connectionPoints = [
  { x: 25, y: 20 },
  { x: 75, y: 30 },
  { x: 20, y: 55 },
  { x: 80, y: 75 },
  // Additional floating points
  { x: 50, y: 40 },
  { x: 45, y: 60 },
  { x: 60, y: 25 },
  { x: 35, y: 75 },
]

// Network connections (which points connect to which)
const connections = [
  [0, 4], [1, 4], [4, 6], [4, 5],
  [2, 5], [5, 7], [5, 3], [1, 6],
  [0, 2], [6, 1], [7, 3],
]

// Stat Card Component
function StatCard({ 
  stat, 
  index 
}: { 
  stat: typeof stats[0]
  index: number 
}) {
  return (
    <motion.div
      className="absolute"
      style={{
        ...stat.position,
        zIndex: 10,
      }}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: stat.delay }}
    >
      <motion.div
        className="relative p-6 rounded-2xl border border-white/10 backdrop-blur-sm"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)',
        }}
        whileHover={{ 
          scale: 1.05,
          borderColor: 'rgba(205,127,50,0.3)',
          boxShadow: '0 25px 50px -15px rgba(205,127,50,0.2)',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Stat value */}
        <div className="flex items-baseline gap-1 mb-2">
          <motion.span 
            className="text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: stat.delay + 0.2, duration: 0.4 }}
          >
            {stat.value}
          </motion.span>
          <motion.span 
            className="text-3xl md:text-4xl font-bold text-copper-50"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: stat.delay + 0.3, duration: 0.4 }}
          >
            {stat.suffix}
          </motion.span>
        </div>

        {/* Label */}
        <motion.p 
          className="text-white/80 text-sm font-medium mb-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: stat.delay + 0.4, duration: 0.3 }}
        >
          {stat.label}
        </motion.p>

        {/* Description */}
        <motion.p 
          className="text-white/40 text-xs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: stat.delay + 0.5, duration: 0.3 }}
        >
          {stat.description}
        </motion.p>

        {/* Corner glow */}
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-copper-50/30 blur-sm" />
      </motion.div>
    </motion.div>
  )
}

// Network Background with connecting lines and dots
function NetworkBackground() {
  return (
    <svg 
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cd7f32" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#cd7f32" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#cd7f32" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="dotGradient">
          <stop offset="0%" stopColor="#e8c08d" stopOpacity="1" />
          <stop offset="100%" stopColor="#cd7f32" stopOpacity="0.5" />
        </radialGradient>
      </defs>

      {/* Connection lines */}
      {connections.map(([from, to], i) => (
        <motion.line
          key={`line-${i}`}
          x1={connectionPoints[from].x}
          y1={connectionPoints[from].y}
          x2={connectionPoints[to].x}
          y2={connectionPoints[to].y}
          stroke="url(#lineGradient)"
          strokeWidth="0.15"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: i * 0.1 }}
        />
      ))}

      {/* Connection points / dots */}
      {connectionPoints.map((point, i) => (
        <motion.g key={`point-${i}`}>
          {/* Outer glow */}
          <motion.circle
            cx={point.x}
            cy={point.y}
            r={i < 4 ? 1.5 : 0.8}
            fill="url(#dotGradient)"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          />
          {/* Pulsing effect for main points */}
          {i < 4 && (
            <motion.circle
              cx={point.x}
              cy={point.y}
              r={2}
              fill="none"
              stroke="#cd7f32"
              strokeWidth="0.1"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: [0.5, 0, 0.5], 
                scale: [1, 2, 1],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.5,
              }}
            />
          )}
        </motion.g>
      ))}
    </svg>
  )
}

export default function Metrics() {
  return (
    <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Transparent background */}
      <div className="absolute inset-0 bg-dark-100/20" />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-copper-100/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-copper-100/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-copper-50 text-sm font-medium tracking-wide uppercase mb-4">
            Why Choose Us
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            By The <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Real data, real opportunities, real results
          </p>
        </motion.div>

        {/* Stats container with network */}
        <div className="relative h-[500px] md:h-[600px] mt-16">
          {/* Network background */}
          <NetworkBackground />

          {/* Stat cards */}
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}

          {/* Additional floating elements */}
          <motion.div
            className="absolute top-[35%] left-[45%] w-2 h-2 rounded-full bg-copper-50/60"
            animate={{ 
              y: [-10, 10, -10],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-[55%] right-[40%] w-1.5 h-1.5 rounded-full bg-copper-100/50"
            animate={{ 
              y: [8, -8, 8],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute bottom-[25%] left-[35%] w-1 h-1 rounded-full bg-bronze-100/40"
            animate={{ 
              y: [-5, 5, -5],
              x: [-3, 3, -3],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          />
        </div>
      </div>
    </section>
  )
}

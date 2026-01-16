'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Real-time Permit Alerts',
    description: 'Get instant notifications when new permits are filed in your territory.',
  },
  {
    title: 'Smart Filtering',
    description: 'AI-powered filters to show only the opportunities that match your criteria.',
  },
  {
    title: 'Territory Management',
    description: 'Lock exclusive access to premium markets before competitors.',
  },
  {
    title: 'Seamless Integration',
    description: 'Connect with your existing CRM and workflow tools via API.',
  },
]

// Phone Frame Component
function PhoneFrame({ 
  children, 
  className = '',
  style = {}
}: { 
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Phone outer frame */}
      <div className="relative bg-[#1a1a1a] rounded-[3rem] p-2 shadow-2xl"
        style={{
          boxShadow: '0 50px 100px -20px rgba(0,0,0,0.8), 0 30px 60px -30px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        {/* Phone inner bezel */}
        <div className="relative bg-[#0d0d0d] rounded-[2.5rem] overflow-hidden">
          {/* Dynamic Island / Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-20" />
          
          {/* Screen content */}
          <div className="relative w-[280px] h-[580px] overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Dark themed phone screen (Left)
function DarkPhoneScreen() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#1a1510] via-[#0d0a07] to-[#0a0806] relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 bg-copper-100/20 rounded-full blur-[80px]" />
      
      {/* Abstract 3D visual placeholder */}
      <div className="absolute top-12 left-0 right-0 h-64 flex items-center justify-center">
        <div className="relative">
          {/* Glowing orbs representing data points */}
          <motion.div
            className="absolute w-16 h-16 bg-gradient-to-br from-copper-50 to-copper-100 rounded-lg shadow-lg"
            style={{ top: '20px', left: '40px', transform: 'rotate(-15deg)' }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-12 h-12 bg-gradient-to-br from-bronze-50 to-bronze-100 rounded-lg shadow-lg"
            style={{ top: '60px', left: '120px', transform: 'rotate(10deg)' }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          <motion.div
            className="absolute w-20 h-14 bg-gradient-to-br from-copper-100/80 to-bronze-100/80 rounded-lg shadow-lg"
            style={{ top: '100px', left: '60px', transform: 'rotate(5deg)' }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
          {/* Connection lines */}
          <svg className="absolute w-48 h-48" style={{ top: '-20px', left: '20px' }}>
            <motion.circle cx="60" cy="50" r="4" fill="#cd7f32" 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle cx="140" cy="90" r="3" fill="#cd7f32"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            <motion.line x1="60" y1="50" x2="140" y2="90" stroke="#cd7f32" strokeWidth="1" strokeOpacity="0.4" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pb-12">
        <h3 className="text-white text-2xl font-bold leading-tight mb-3">
          Track every<br />
          <span className="text-copper-50">permit in real time</span>
        </h3>
        <p className="text-white/50 text-sm mb-6">
          Monitor construction permits and manage opportunities from one powerful platform.
        </p>
        
        {/* CTA Button */}
        <motion.button
          className="w-full py-4 bg-gradient-to-r from-copper-100 to-bronze-100 text-dark-100 font-semibold rounded-xl flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Get Started</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>
      </div>
    </div>
  )
}

// Light themed phone screen (Right)
function LightPhoneScreen() {
  return (
    <div className="w-full h-full bg-[#f8f7f5] relative pt-12">
      {/* Header */}
      <div className="px-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-copper-100 to-bronze-100 flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h4 className="text-[#1a1a1a] font-semibold">PermitIQX</h4>
            <p className="text-[#666] text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Connected
            </p>
          </div>
          <div className="ml-auto flex gap-2">
            <div className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center">
              <svg className="w-4 h-4 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-5 mb-4">
        <div className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <svg className="w-4 h-4 text-[#999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-[#999] text-sm">Search permits...</span>
        </div>
      </div>

      {/* Active Permits Section */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-[#1a1a1a] font-semibold">Active Permits</h5>
          <span className="text-copper-100 text-xs font-medium">View All</span>
        </div>
        
        {/* Permit Card */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-3">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-copper-100/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-copper-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <p className="text-[#1a1a1a] font-medium text-sm">#AZ25-0847</p>
                <p className="text-[#999] text-xs">Commercial Build</p>
              </div>
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Active</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#666]">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Austin, TX
            </span>
            <span>$2.4M</span>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-[#1a1a1a] font-semibold">Recent Activity</h5>
          <span className="text-copper-100 text-xs font-medium">See All</span>
        </div>
        
        {/* Activity Items */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-[#1a1a1a] text-sm font-medium">New permit claimed</p>
              <p className="text-[#999] text-xs">Miami, FL • Just now</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-[#1a1a1a] text-sm font-medium">Territory unlocked</p>
              <p className="text-[#999] text-xs">Houston, TX • 2h ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-3 bg-[#f8f7f5]">
        <div className="bg-[#1a1a1a] rounded-full py-2 px-4 flex items-center justify-around">
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-copper-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-white text-[10px]">Home</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-50">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-50">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section 
      id="how-it-works" 
      className="py-24 lg:py-32 px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Transparent background with subtle overlay for depth */}
      <div className="absolute inset-0 bg-dark-100/30" />
      
      {/* Subtle floor reflection effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark-100/40 to-transparent" />

      {/* Ambient glow - subtle to not block stars */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-copper-100/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-copper-50 text-sm font-medium tracking-wide uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powerful <span className="gradient-text">Mobile Experience</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Access construction permit data anywhere, anytime with our intuitive platform
          </p>
        </motion.div>

        {/* Main content - Phones and Features */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Phone mockups container */}
          <div className="relative flex-shrink-0">
            {/* Platform/Surface effect */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[500px] h-16 bg-gradient-to-t from-transparent via-white/5 to-transparent rounded-full blur-xl" />
            
            <div className="flex items-end gap-4 lg:gap-6">
              {/* Left Phone (Dark) - tilted */}
              <PhoneFrame 
                className="transform -rotate-6 translate-y-4"
                style={{ 
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <DarkPhoneScreen />
              </PhoneFrame>

              {/* Right Phone (Light) - tilted opposite */}
              <PhoneFrame 
                className="transform rotate-6 -translate-y-4"
                style={{ 
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <LightPhoneScreen />
              </PhoneFrame>
            </div>
          </div>

          {/* Features list */}
          <div className="flex-1 max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
                Everything you need to<br />
                <span className="text-copper-50">dominate your market</span>
              </h3>

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex gap-4 group"
                  >
                    {/* Number indicator */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-copper-100/10 border border-copper-100/20 flex items-center justify-center group-hover:bg-copper-100/20 transition-colors">
                      <span className="text-copper-50 font-semibold text-sm">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-semibold mb-1 group-hover:text-copper-50 transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.8 }}
                className="mt-10"
              >
                <button className="px-8 py-4 bg-gradient-to-r from-copper-100 to-bronze-100 text-dark-100 font-semibold rounded-xl hover:shadow-lg hover:shadow-copper-100/25 transition-all">
                  Start Free Trial
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

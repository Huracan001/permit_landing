'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

// Animated Padlock Icon
function PadlockIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lock body */}
      <motion.rect
        x="20"
        y="35"
        width="40"
        height="32"
        rx="4"
        fill="url(#lockGradient)"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isActive ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.4 }}
      />
      {/* Shackle */}
      <motion.path
        d="M28 35V28C28 21.373 33.373 16 40 16C46.627 16 52 21.373 52 28V35"
        stroke="url(#shackleGradient)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, rotate: -30, originX: "52px", originY: "35px" }}
        animate={isActive ? { pathLength: 1, rotate: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
      {/* Keyhole */}
      <motion.circle
        cx="40"
        cy="48"
        r="4"
        fill="#0b0e14"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      />
      <motion.rect
        x="38"
        y="50"
        width="4"
        height="8"
        rx="1"
        fill="#0b0e14"
        initial={{ opacity: 0, scaleY: 0 }}
        animate={isActive ? { opacity: 1, scaleY: 1 } : {}}
        transition={{ delay: 0.6 }}
      />
      <defs>
        <linearGradient id="lockGradient" x1="20" y1="35" x2="60" y2="67" gradientUnits="userSpaceOnUse">
          <stop stopColor="#cd7f32" />
          <stop offset="1" stopColor="#b87333" />
        </linearGradient>
        <linearGradient id="shackleGradient" x1="28" y1="16" x2="52" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#cd7f32" />
          <stop offset="1" stopColor="#b87333" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Animated Chart Icon
function ChartIcon({ isActive }: { isActive: boolean }) {
  const bars = [
    { height: 25, delay: 0 },
    { height: 40, delay: 0.1 },
    { height: 30, delay: 0.2 },
    { height: 50, delay: 0.3 },
    { height: 35, delay: 0.4 },
  ]

  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Baseline */}
      <motion.line
        x1="10"
        y1="65"
        x2="70"
        y2="65"
        stroke="#b87333"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={isActive ? { pathLength: 1 } : {}}
        transition={{ duration: 0.3 }}
      />
      {/* Bars */}
      {bars.map((bar, i) => (
        <motion.rect
          key={i}
          x={15 + i * 12}
          y={65 - bar.height}
          width="8"
          height={bar.height}
          rx="2"
          fill="url(#barGradient)"
          initial={{ scaleY: 0, originY: "100%" }}
          animate={isActive ? { scaleY: 1 } : {}}
          transition={{ duration: 0.4, delay: bar.delay }}
        />
      ))}
      {/* Trend line */}
      <motion.path
        d="M18 55 L30 45 L42 50 L54 30 L66 25"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={isActive ? { pathLength: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      {/* Trend dot */}
      <motion.circle
        cx="66"
        cy="25"
        r="4"
        fill="#cd7f32"
        initial={{ scale: 0 }}
        animate={isActive ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: 1 }}
      />
      <defs>
        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#cd7f32" />
          <stop offset="1" stopColor="#b87333" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Animated Target Icon with Arrow
function TargetIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer ring */}
      <motion.circle
        cx="40"
        cy="40"
        r="30"
        stroke="#b87333"
        strokeWidth="3"
        fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.3 }}
      />
      {/* Middle ring */}
      <motion.circle
        cx="40"
        cy="40"
        r="20"
        stroke="#cd7f32"
        strokeWidth="3"
        fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.15 }}
      />
      {/* Inner ring */}
      <motion.circle
        cx="40"
        cy="40"
        r="10"
        stroke="#b87333"
        strokeWidth="3"
        fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.3 }}
      />
      {/* Center dot */}
      <motion.circle
        cx="40"
        cy="40"
        r="4"
        fill="#cd7f32"
        initial={{ scale: 0 }}
        animate={isActive ? { scale: 1 } : {}}
        transition={{ duration: 0.2, delay: 0.45 }}
      />
      {/* Arrow */}
      <motion.g
        initial={{ x: 30, y: -30, opacity: 0 }}
        animate={isActive ? { x: 0, y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.6, type: "spring", stiffness: 200 }}
      >
        <line x1="55" y1="25" x2="42" y2="38" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M58 18 L60 28 L50 26 Z" fill="#fff" />
      </motion.g>
      {/* Impact effect */}
      <motion.circle
        cx="40"
        cy="40"
        r="8"
        fill="#cd7f32"
        initial={{ scale: 0, opacity: 0.8 }}
        animate={isActive ? { scale: 2, opacity: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.9 }}
      />
    </svg>
  )
}

// Animated Intelligence Icon (Brain with data nodes)
function IntelligenceIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Brain outline left */}
      <motion.path
        d="M40 60 C40 60 25 55 22 45 C19 35 22 28 28 25 C28 20 32 15 40 15"
        stroke="#b87333"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={isActive ? { pathLength: 1 } : {}}
        transition={{ duration: 0.5 }}
      />
      {/* Brain outline right */}
      <motion.path
        d="M40 60 C40 60 55 55 58 45 C61 35 58 28 52 25 C52 20 48 15 40 15"
        stroke="#cd7f32"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={isActive ? { pathLength: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      {/* Data nodes */}
      {[
        { cx: 30, cy: 30, delay: 0.5 },
        { cx: 50, cy: 30, delay: 0.6 },
        { cx: 35, cy: 42, delay: 0.7 },
        { cx: 45, cy: 42, delay: 0.8 },
        { cx: 40, cy: 55, delay: 0.9 },
      ].map((node, i) => (
        <motion.circle
          key={i}
          cx={node.cx}
          cy={node.cy}
          r="4"
          fill="#cd7f32"
          initial={{ scale: 0 }}
          animate={isActive ? { scale: 1 } : {}}
          transition={{ duration: 0.2, delay: node.delay }}
        />
      ))}
      {/* Connection lines */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
      >
        <line x1="30" y1="30" x2="35" y2="42" stroke="#b87333" strokeWidth="1.5" opacity="0.6" />
        <line x1="50" y1="30" x2="45" y2="42" stroke="#b87333" strokeWidth="1.5" opacity="0.6" />
        <line x1="35" y1="42" x2="40" y2="55" stroke="#b87333" strokeWidth="1.5" opacity="0.6" />
        <line x1="45" y1="42" x2="40" y2="55" stroke="#b87333" strokeWidth="1.5" opacity="0.6" />
        <line x1="35" y1="42" x2="45" y2="42" stroke="#b87333" strokeWidth="1.5" opacity="0.6" />
      </motion.g>
      {/* Pulse effect */}
      <motion.circle
        cx="40"
        cy="38"
        r="20"
        stroke="#cd7f32"
        strokeWidth="1"
        fill="none"
        initial={{ scale: 0.5, opacity: 0.8 }}
        animate={isActive ? { scale: 1.5, opacity: 0 } : {}}
        transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatDelay: 1 }}
      />
    </svg>
  )
}

// Animated Map with Pins
function MapIcon({ isActive }: { isActive: boolean }) {
  const pins = [
    { x: 25, y: 35, delay: 0.5 }, // US
    { x: 55, y: 30, delay: 0.7 }, // UK
    { x: 35, y: 25, delay: 0.9 }, // Canada
    { x: 62, y: 42, delay: 1.1 }, // UAE
  ]

  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Map background */}
      <motion.rect
        x="10"
        y="18"
        width="60"
        height="44"
        rx="4"
        fill="#1a1a2e"
        stroke="#b87333"
        strokeWidth="2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.3 }}
      />
      {/* Simplified continent shapes */}
      <motion.path
        d="M18 35 Q22 30 28 32 Q32 28 38 30 L36 40 Q30 42 22 38 Z"
        fill="#b87333"
        fillOpacity="0.3"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      />
      <motion.path
        d="M50 28 Q54 26 58 30 Q62 32 60 38 Q56 40 52 36 Z"
        fill="#b87333"
        fillOpacity="0.3"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      />
      <motion.path
        d="M58 40 Q64 38 66 44 Q64 50 58 48 Z"
        fill="#b87333"
        fillOpacity="0.3"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
      />
      {/* Grid lines */}
      <motion.g
        stroke="#b87333"
        strokeWidth="0.5"
        strokeOpacity="0.3"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        <line x1="10" y1="30" x2="70" y2="30" />
        <line x1="10" y1="40" x2="70" y2="40" />
        <line x1="10" y1="50" x2="70" y2="50" />
        <line x1="25" y1="18" x2="25" y2="62" />
        <line x1="40" y1="18" x2="40" y2="62" />
        <line x1="55" y1="18" x2="55" y2="62" />
      </motion.g>
      {/* Pins */}
      {pins.map((pin, i) => (
        <motion.g key={i}>
          <motion.path
            d={`M${pin.x} ${pin.y + 8} L${pin.x - 4} ${pin.y} Q${pin.x - 4} ${pin.y - 6} ${pin.x} ${pin.y - 6} Q${pin.x + 4} ${pin.y - 6} ${pin.x + 4} ${pin.y} Z`}
            fill="#cd7f32"
            initial={{ scale: 0, y: -10, opacity: 0 }}
            animate={isActive ? { scale: 1, y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: pin.delay, type: "spring", stiffness: 300 }}
          />
          <motion.circle
            cx={pin.x}
            cy={pin.y - 2}
            r="2"
            fill="#0b0e14"
            initial={{ scale: 0 }}
            animate={isActive ? { scale: 1 } : {}}
            transition={{ delay: pin.delay + 0.1 }}
          />
          {/* Pulse ring */}
          <motion.circle
            cx={pin.x}
            cy={pin.y}
            r="6"
            stroke="#cd7f32"
            strokeWidth="1"
            fill="none"
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={isActive ? { scale: 2, opacity: 0 } : {}}
            transition={{ duration: 1, delay: pin.delay + 0.3, repeat: Infinity, repeatDelay: 2 }}
          />
        </motion.g>
      ))}
    </svg>
  )
}

const features = [
  {
    title: 'Premium Exclusivity',
    description: 'Territory locks ensure exclusive access to high-value opportunities in your target market.',
    IconComponent: PadlockIcon,
  },
  {
    title: 'Real-time Data',
    description: 'Access live construction permit data as it becomes available from public sources.',
    IconComponent: ChartIcon,
  },
  {
    title: 'Targeted Leads',
    description: 'Filter and prioritize leads based on project value, type, and location.',
    IconComponent: TargetIcon,
  },
  {
    title: 'Market Intelligence',
    description: 'Analytics and insights to understand construction trends and opportunities.',
    IconComponent: IntelligenceIcon,
  },
  {
    title: 'Multi-Market',
    description: 'Coverage across US cities, Canada, and UK contract tenders.',
    IconComponent: MapIcon,
  },
]

export default function Features() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % features.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % features.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length)
  }

  // Get visible cards (previous, current, next)
  const getCardIndex = (offset: number) => {
    return (currentIndex + offset + features.length) % features.length
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 10,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      zIndex: 0,
    }),
  }

  const SideIcon = ({ index }: { index: number }) => {
    const IconComponent = features[index].IconComponent
    return <IconComponent isActive={false} />
  }

  return (
    <section id="features" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Orange/Copper gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-copper-100/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-bronze-100/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper-50 text-sm font-medium tracking-wide uppercase mb-4">
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powerful Tools for
            <br />
            <span className="gradient-text">
              Construction Intelligence
            </span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative h-[500px] md:h-[480px]">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-copper-100/50 transition-all backdrop-blur-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-copper-100/50 transition-all backdrop-blur-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Container */}
          <div className="relative h-full flex items-center justify-center px-16 md:px-24">
            {/* Left Card (Previous) */}
            <motion.div
              key={`left-${getCardIndex(-1)}`}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 0.5, x: 0 }}
              className="absolute left-0 md:left-8 w-[280px] h-[380px] hidden md:block"
              style={{
                filter: 'brightness(0.7)',
              }}
            >
              <div 
                className="h-full rounded-3xl bg-gradient-to-b from-copper-100/20 via-dark-50/80 to-dark-100/90 border border-copper-100/20 p-8 backdrop-blur-sm"
                style={{
                  boxShadow: '0 25px 50px -12px rgba(184, 115, 51, 0.15), 0 0 0 1px rgba(184, 115, 51, 0.1)',
                }}
              >
                {/* Top gradient area */}
                <div className="h-32 -mx-8 -mt-8 mb-6 rounded-t-3xl bg-gradient-to-br from-copper-100/30 via-bronze-100/20 to-transparent flex items-center justify-center">
                  <SideIcon index={getCardIndex(-1)} />
                </div>
                <h3 className="text-xl font-semibold text-white/70 mb-3">
                  {features[getCardIndex(-1)].title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {features[getCardIndex(-1)].description}
                </p>
              </div>
            </motion.div>

            {/* Center Card (Active) */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                }}
                className="w-[320px] md:w-[400px] h-[440px] md:h-[420px] z-10"
              >
                <div 
                  className="h-full rounded-3xl bg-gradient-to-b from-copper-100/30 via-dark-50/90 to-dark-100 border border-copper-100/30 backdrop-blur-md overflow-hidden"
                  style={{
                    boxShadow: '0 35px 60px -15px rgba(184, 115, 51, 0.3), 0 0 0 1px rgba(184, 115, 51, 0.2), 0 0 80px rgba(184, 115, 51, 0.15)',
                  }}
                >
                  {/* Top gradient area with icon */}
                  <div className="h-44 bg-gradient-to-br from-copper-100/40 via-bronze-100/30 to-copper-100/10 flex items-center justify-center relative overflow-hidden">
                    {/* Decorative lines */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent transform -rotate-12" />
                      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent transform rotate-6" />
                      <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent transform -rotate-3" />
                    </div>
                    
                    {/* Floating diamonds/shapes */}
                    <motion.div
                      animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-8 right-8 w-8 h-8 bg-copper-100/30 rotate-45 rounded-sm"
                    />
                    <motion.div
                      animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute bottom-8 left-8 w-6 h-6 bg-copper-100/20 rotate-45 rounded-sm"
                    />
                    
                    {/* Main icon */}
                    <div className="relative z-10">
                      {(() => {
                        const IconComponent = features[currentIndex].IconComponent
                        return <IconComponent isActive={true} />
                      })()}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10">
                    {/* Title */}
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-2xl md:text-3xl font-bold text-white mb-4"
                    >
                      {features[currentIndex].title}
                    </motion.h3>

                    {/* Description */}
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-base text-white/70 leading-relaxed"
                    >
                      {features[currentIndex].description}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Card (Next) */}
            <motion.div
              key={`right-${getCardIndex(1)}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 0.5, x: 0 }}
              className="absolute right-0 md:right-8 w-[280px] h-[380px] hidden md:block"
              style={{
                filter: 'brightness(0.7)',
              }}
            >
              <div 
                className="h-full rounded-3xl bg-gradient-to-b from-copper-100/20 via-dark-50/80 to-dark-100/90 border border-copper-100/20 p-8 backdrop-blur-sm"
                style={{
                  boxShadow: '0 25px 50px -12px rgba(184, 115, 51, 0.15), 0 0 0 1px rgba(184, 115, 51, 0.1)',
                }}
              >
                {/* Top gradient area */}
                <div className="h-32 -mx-8 -mt-8 mb-6 rounded-t-3xl bg-gradient-to-br from-copper-100/30 via-bronze-100/20 to-transparent flex items-center justify-center">
                  <SideIcon index={getCardIndex(1)} />
                </div>
                <h3 className="text-xl font-semibold text-white/70 mb-3">
                  {features[getCardIndex(1)].title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {features[getCardIndex(1)].description}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-gradient-to-r from-copper-100 to-bronze-100'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Bottom Glow Effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[600px] h-[300px] pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-copper-100/20 via-bronze-100/10 to-transparent rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-copper-100/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}

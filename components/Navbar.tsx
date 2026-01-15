'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [productsOpen, setProductsOpen] = useState(false)
  const [socialsOpen, setSocialsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left-aligned logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold gradient-text">
              PermitIQX
            </a>
          </div>

          {/* Right-aligned menu items */}
          <div className="hidden md:flex items-center gap-8">
            {/* Products Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
                className="text-white/90 hover:text-white text-sm font-medium transition-colors"
              >
                Products
              </button>
              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                    className="absolute top-full left-0 mt-2 w-48 glass-effect rounded-xl border border-white/10 p-2"
                  >
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      Platform
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      API
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      Analytics
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Socials Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setSocialsOpen(true)}
                onMouseLeave={() => setSocialsOpen(false)}
                className="text-white/90 hover:text-white text-sm font-medium transition-colors"
              >
                Socials
              </button>
              <AnimatePresence>
                {socialsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setSocialsOpen(true)}
                    onMouseLeave={() => setSocialsOpen(false)}
                    className="absolute top-full left-0 mt-2 w-48 glass-effect rounded-xl border border-white/10 p-2"
                  >
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      Twitter
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      Discord
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">
                      Telegram
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* About Link */}
            <a
              href="#about"
              className="text-white/90 hover:text-white text-sm font-medium transition-colors"
            >
              About
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

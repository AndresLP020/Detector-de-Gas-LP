'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Sistema', href: '#sistema' },
    { name: 'Características', href: '#caracteristicas' },
    { name: 'Instalación', href: '#instalacion' },
    { name: 'Contacto', href: '#contacto' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-primary-50/80 backdrop-blur-md border-b border-glow-purple/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-8 h-8 rounded border border-green-400 bg-green-400/10 flex items-center justify-center">
              <div className="w-4 h-4 rounded border border-green-400 animate-pulse-glow">
                <span className="text-xs">🛡️</span>
              </div>
            </div>
            <span className="text-xl font-bold text-white matrix-text">SafeGuard Pro</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-glow-purple px-3 py-2 text-sm font-medium transition-colors duration-300 relative group"
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.name}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-glow-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.a
              href="/login"
              className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Acceder
            </motion.a>
            <motion.button
              className="bg-green-500 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors duration-300 shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Solicitar Demo
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary-100/95 backdrop-blur-md border-t border-glow-purple/20"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-glow-purple block px-3 py-2 text-base font-medium transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
            <div className="border-t border-gray-700 pt-4 pb-3">
              <div className="flex items-center px-3 space-x-3">
                <a href="/login" className="text-gray-300 hover:text-white text-base font-medium">
                  Acceder
                </a>
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-base font-medium">
                  Solicitar Demo
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
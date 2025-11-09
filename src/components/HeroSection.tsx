'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const HeroSection = () => {
  const [gasLevel, setGasLevel] = useState(0.02)

  useEffect(() => {
    const interval = setInterval(() => {
      setGasLevel(prev => Math.max(0, prev + (Math.random() - 0.5) * 0.01))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 relative">
      {/* Hero Content */}
      <div className="max-w-7xl mx-auto text-center relative z-10">
        
        {/* Status Display */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-4 mb-8 px-6 py-3 rounded-lg bg-green-500/10 border border-green-500/30 backdrop-blur-sm"
        >
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-300">ESTADO</span>
            <div className="flex space-x-1">
              <motion.div
                className="w-3 h-3 bg-green-400 rounded-full"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className="text-sm text-gray-300">SEGURO</span>
            <motion.span
              className="text-green-400 font-mono text-lg font-bold"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {gasLevel.toFixed(3)} ppm
            </motion.span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            <span className="block text-gray-400">Sistema inteligente de</span>
            <span className="block matrix-text animate-glow">Detección de Gas LP</span>
            <span className="block text-glow-purple">y Prevención</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed"
        >
          Protege tu hogar y empresa con tecnología avanzada que detecta fugas de gas LP y humo
          <br />
          para prevenir incendios y garantizar la seguridad de tu familia.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <motion.button
            className="px-8 py-4 bg-glow-purple text-white rounded-lg font-semibold text-lg hover:bg-glow-purple/80 transition-all duration-300 glow-border min-w-[200px]"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)" 
            }}
            whileTap={{ scale: 0.95 }}
          >
            Instalar Sistema
          </motion.button>
          <motion.button
            className="px-8 py-4 border border-glow-purple/50 text-glow-purple rounded-lg font-semibold text-lg hover:bg-glow-purple/10 transition-all duration-300 min-w-[200px]"
            whileHover={{ 
              scale: 1.05,
              borderColor: "rgba(139, 92, 246, 1)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Demostración
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto"
        >
          {[
            { label: "Hogares Protegidos", value: "2,500+", icon: "🏠" },
            { label: "Detección Precisa", value: "99.2%", icon: "🎯" },
            { label: "Incendios Prevenidos", value: "150+", icon: "🚫�" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 rounded-lg bg-primary-100/30 border border-glow-purple/20 backdrop-blur-sm"
              whileHover={{ scale: 1.05, borderColor: "rgba(139, 92, 246, 0.5)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-glow-purple mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating security particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 6 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
        {/* Safety wave effects */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute w-16 h-16 border border-orange-400/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.8,
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
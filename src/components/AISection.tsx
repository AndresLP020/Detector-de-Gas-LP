'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const AISection = () => {
  const [bubbles, setBubbles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([])

  useEffect(() => {
    const bubbleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      delay: Math.random() * 3
    }))
    setBubbles(bubbleArray)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-primary-50 to-primary-100">
      {/* Next-Gen AI Engine Label */}
      <motion.div
        className="absolute top-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-400 tracking-wider"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        03 — NEXT-GEN AI ENGINE
      </motion.div>

      {/* Central Bubble Effect */}
      <div className="relative">
        {/* Main Sphere Container */}
        <motion.div
          className="relative w-96 h-96 mx-auto"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Outer Glow Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-purple-500/30"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Inner Sphere with Particles */}
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/20 overflow-hidden">
            
            {/* Floating Particles inside sphere */}
            {bubbles.slice(0, 30).map((bubble) => (
              <motion.div
                key={bubble.id}
                className="absolute rounded-full bg-gradient-to-br from-purple-400/60 to-blue-400/60"
                style={{
                  width: `${bubble.size}px`,
                  height: `${bubble.size}px`,
                  left: `${bubble.x}%`,
                  top: `${bubble.y}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, -10, 0],
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 6 + bubble.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: bubble.delay
                }}
              />
            ))}

            {/* Central Core */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500"
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: [
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                  '0 0 40px rgba(139, 92, 246, 0.8)',
                  '0 0 20px rgba(139, 92, 246, 0.5)'
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Corner Elements */}
          {[
            { top: '10%', left: '10%' },
            { top: '10%', right: '10%' },
            { bottom: '10%', left: '10%' },
            { bottom: '10%', right: '10%' }
          ].map((position, index) => (
            <motion.div
              key={index}
              className="absolute w-8 h-8 border border-gray-500/50"
              style={position}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
            >
              <div className="absolute top-0 left-0 w-2 h-2 bg-gray-500/50"></div>
              <div className="absolute top-0 right-0 w-2 h-2 bg-gray-500/50"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-gray-500/50"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-gray-500/50"></div>
            </motion.div>
          ))}

          {/* Side Controls */}
          <motion.div
            className="absolute left-[-100px] top-1/2 transform -translate-y-1/2 flex flex-col space-y-4"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-8 h-8 border border-gray-500/50 flex items-center justify-center">
              <span className="text-xs text-gray-400">+</span>
            </div>
            <div className="w-16 h-2 bg-gray-700/50 rounded">
              <motion.div
                className="h-full bg-purple-500 rounded"
                animate={{ width: ['0%', '70%', '40%', '70%'] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute right-[-100px] top-1/2 transform -translate-y-1/2 flex flex-col space-y-4"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <div className="w-8 h-8 border border-gray-500/50 flex items-center justify-center">
              <span className="text-xs text-gray-400">×</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="block">AI-driven traded,</span>
            <span className="block text-gray-500">perfected.</span>
          </h2>
          
          <motion.p
            className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
          >
            <span className="font-semibold text-white">It&apos;s time to master the market.</span> Blackalgo redefines trading with
            <br />
            self-learning AI, real-time optimization, and strategic risk-management.
          </motion.p>

          {/* Feature Icons */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12 text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            <div className="flex items-center space-x-3">
              <motion.div
                className="w-6 h-6 text-purple-400"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                ⚡
              </motion.div>
              <span>Lightning-fast processing</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <motion.div
                className="w-6 h-6 text-purple-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🛡️
              </motion.div>
              <span>Institutional-grade security</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <motion.div
                className="w-6 h-6 text-purple-400"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⚙️
              </motion.div>
              <span>Real-time, adaptive algorithms</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating bubbles in background */}
        {bubbles.slice(30).map((bubble) => (
          <motion.div
            key={`bg-${bubble.id}`}
            className="absolute rounded-full bg-purple-500/10 backdrop-blur-sm"
            style={{
              width: `${bubble.size * 3}px`,
              height: `${bubble.size * 3}px`,
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + bubble.delay,
              repeat: Infinity,
              ease: "easeInOut",
              delay: bubble.delay
            }}
          />
        ))}

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-cyber-grid opacity-20" />
      </div>

      {/* AI Label */}
      <motion.div
        className="absolute top-8 right-8 text-sm text-gray-400 tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
      >
        AI
      </motion.div>
    </section>
  )
}

export default AISection
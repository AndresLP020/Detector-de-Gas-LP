'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const RiskSection = () => {
  const [riskLevel, setRiskLevel] = useState(65) // Dynamic risk level
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskLevel(prev => {
        const newLevel = prev + (Math.random() - 0.5) * 10
        return Math.max(20, Math.min(100, newLevel))
      })
      setIsActive(prev => !prev)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const circumference = 2 * Math.PI * 100 // radius = 100
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (riskLevel / 100) * circumference

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-primary-100 to-primary-50">
      {/* Section Label */}
      <motion.div
        className="absolute top-8 left-8 text-sm text-gray-400 tracking-wider"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        05 — RISK
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Main Risk Gauge */}
        <div className="relative mb-16">
          <motion.div
            className="relative w-80 h-80 mx-auto"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {/* Outer Ring Segments */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 240 240">
              {/* Background Circle */}
              <circle
                cx="120"
                cy="120"
                r="100"
                fill="none"
                stroke="rgba(75, 85, 99, 0.3)"
                strokeWidth="8"
              />
              
              {/* Risk Level Arc */}
              <motion.circle
                cx="120"
                cy="120"
                r="100"
                fill="none"
                stroke="url(#riskGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />

              {/* Gradient Definition */}
              <defs>
                <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>

              {/* Risk Level Indicators */}
              {[0, 25, 50, 75, 100].map((level, index) => {
                const angle = (level / 100) * 360 - 90
                const x1 = 120 + 90 * Math.cos((angle * Math.PI) / 180)
                const y1 = 120 + 90 * Math.sin((angle * Math.PI) / 180)
                const x2 = 120 + 100 * Math.cos((angle * Math.PI) / 180)
                const y2 = 120 + 100 * Math.sin((angle * Math.PI) / 180)

                return (
                  <line
                    key={level}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={level <= riskLevel ? '#8b5cf6' : 'rgba(75, 85, 99, 0.5)'}
                    strokeWidth="2"
                  />
                )
              })}
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                {/* Risk Icons */}
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <motion.div
                    className="w-8 h-8 border border-gray-500/50 flex items-center justify-center"
                    animate={{ 
                      borderColor: isActive ? '#8b5cf6' : 'rgba(75, 85, 99, 0.5)',
                      scale: isActive ? 1.1 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-4 h-4 bg-gray-500/50 rounded"></div>
                  </motion.div>
                  
                  <motion.div
                    className="w-8 h-8 border border-purple-500/50 flex items-center justify-center"
                    animate={{ 
                      borderColor: isActive ? '#8b5cf6' : 'rgba(139, 92, 246, 0.5)',
                      scale: isActive ? 1.1 : 1
                    }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <div className="w-4 h-4 bg-purple-500/50 rounded"></div>
                  </motion.div>
                </div>

                {/* Dynamic Label */}
                <motion.div
                  className="bg-purple-900/50 px-4 py-2 rounded border border-purple-500/30 mb-4"
                  animate={{ 
                    backgroundColor: isActive ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)',
                    borderColor: isActive ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.3)'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-purple-300 text-sm font-semibold">Dynamic</span>
                </motion.div>

                <div className="text-xs text-gray-400 uppercase tracking-wider">
                  Tailored Risk Management
                </div>
              </div>
            </div>

            {/* Corner Brackets */}
            {[
              { top: '-10px', left: '-10px', rotate: 0 },
              { top: '-10px', right: '-10px', rotate: 90 },
              { bottom: '-10px', left: '-10px', rotate: -90 },
              { bottom: '-10px', right: '-10px', rotate: 180 }
            ].map((position, index) => (
              <motion.div
                key={index}
                className="absolute w-6 h-6 border-l-2 border-t-2 border-purple-500/50"
                style={position}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
              />
            ))}
          </motion.div>
        </div>

        {/* Main Heading */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Multi-tiered risk strategies.
          </h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            <span className="font-semibold text-white">Full control, zero guesswork.</span> Choose from Conservative, Balanced,
            <br />
            or Dynamic trading styles, adjusting risk tolerance to your preference.
          </p>
        </motion.div>

        {/* Strategy Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          {[
            {
              title: 'Conservative',
              description: 'Low risk, steady returns',
              risk: '15-25%',
              color: 'green',
              icon: '🛡️'
            },
            {
              title: 'Balanced',
              description: 'Moderate risk, balanced growth',
              risk: '25-45%',
              color: 'yellow',
              icon: '⚖️'
            },
            {
              title: 'Dynamic',
              description: 'Higher risk, maximum potential',
              risk: '45-75%',
              color: 'purple',
              icon: '🚀'
            }
          ].map((strategy, index) => (
            <motion.div
              key={strategy.title}
              className="bg-primary-100/30 border border-glow-cyan/20 rounded-lg p-6 backdrop-blur-sm"
              whileHover={{ 
                scale: 1.05, 
                borderColor: 'rgba(139, 92, 246, 0.5)',
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.2)'
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-2xl mb-4">{strategy.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{strategy.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{strategy.description}</p>
              <div className="text-purple-300 font-mono">Risk: {strategy.risk}</div>
              
              {/* Mini Risk Indicator */}
              <div className="mt-4 h-1 bg-gray-700 rounded overflow-hidden">
                <motion.div
                  className={`h-full bg-${strategy.color}-500 rounded`}
                  initial={{ width: 0 }}
                  animate={{ width: strategy.risk.split('-')[1] }}
                  transition={{ duration: 1, delay: 2 + index * 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Background Risk Data */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-mono text-purple-500/20"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
              }}
              animate={{
                opacity: [0.1, 0.3, 0.1],
                y: [0, -20, 0],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              {['RISK', 'VAR', 'β', 'σ', 'α', '∆'][Math.floor(Math.random() * 6)]}: {Math.random().toFixed(3)}
            </motion.div>
          ))}
        </div>
      </div>

      {/* RISK Label */}
      <motion.div
        className="absolute top-8 right-8 text-sm text-gray-400 tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        RISK
      </motion.div>
    </section>
  )
}

export default RiskSection
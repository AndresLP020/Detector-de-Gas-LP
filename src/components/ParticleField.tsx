'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Particle {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  opacity: number
}

interface Connection {
  id: string
  from: Particle
  to: Particle
  opacity: number
}

const ParticleField = () => {
  const [particles, setParticles] = useState<Particle[]>([])
  const [connections, setConnections] = useState<Connection[]>([])

  useEffect(() => {
    // Initialize particles
    const initialParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: `particle-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      color: ['#00d4ff', '#8b5cf6', '#00ff88'][Math.floor(Math.random() * 3)],
      opacity: Math.random() * 0.8 + 0.2
    }))

    setParticles(initialParticles)

    const animationInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          x: (particle.x + particle.vx + 100) % 100,
          y: (particle.y + particle.vy + 100) % 100,
          opacity: Math.sin(Date.now() * 0.001 + particle.x) * 0.3 + 0.7
        }))
      )
    }, 50)

    return () => clearInterval(animationInterval)
  }, [])

  useEffect(() => {
    // Generate connections between nearby particles
    const newConnections: Connection[] = []
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i]
        const p2 = particles[j]
        const distance = Math.sqrt(
          Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2)
        )
        
        if (distance < 20 && newConnections.length < 15) {
          newConnections.push({
            id: `connection-${i}-${j}`,
            from: p1,
            to: p2,
            opacity: Math.max(0, 1 - distance / 20) * 0.3
          })
        }
      }
    }
    
    setConnections(newConnections)
  }, [particles])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* SVG for connection lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#00d4ff', stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: '#00d4ff', stopOpacity: 0.6 }} />
            <stop offset="100%" style={{ stopColor: '#00d4ff', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {connections.map(connection => (
          <motion.line
            key={connection.id}
            x1={`${connection.from.x}%`}
            y1={`${connection.from.y}%`}
            x2={`${connection.to.x}%`}
            y2={`${connection.to.y}%`}
            stroke="url(#connectionGradient)"
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: connection.opacity }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </svg>

      {/* Particles */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
          }}
          animate={{
            opacity: particle.opacity,
            scale: [1, 1.2, 1],
          }}
          transition={{
            opacity: { duration: 0.1 },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      ))}

      {/* Floating code fragments */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`code-${i}`}
          className="absolute text-xs font-mono text-glow-cyan/30"
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          {['0x1A2B', 'ETH.', 'BTC+', '█▓▒░', 'AI.exe', '100%', '$$$', '>>_'][i]}
        </motion.div>
      ))}
    </div>
  )
}

export default ParticleField
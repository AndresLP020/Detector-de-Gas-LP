'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  type: 'dot' | 'ring' | 'cross'
}

interface Connection {
  id: number
  particle1: Particle
  particle2: Particle
  opacity: number
}

const TechParticleField = () => {
  const [particles, setParticles] = useState<Particle[]>([])
  const [connections, setConnections] = useState<Connection[]>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  const colors = ['#8b5cf6', '#a855f7', '#6b21a8', '#9333ea', '#c4b5fd']

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Generate particles
    const generateParticles = () => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 80; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
          type: ['dot', 'ring', 'cross'][Math.floor(Math.random() * 3)] as 'dot' | 'ring' | 'cross'
        })
      }
      setParticles(newParticles)
    }

    generateParticles()

    // Animation loop
    const animate = () => {
      if (!ctx || !canvas) return

      // Clear canvas with fade effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      setParticles(prevParticles => {
        const updatedParticles = prevParticles.map(particle => {
          // Update position
          let newX = particle.x + particle.vx
          let newY = particle.y + particle.vy

          // Bounce off edges
          if (newX < 0 || newX > canvas.width) particle.vx *= -1
          if (newY < 0 || newY > canvas.height) particle.vy *= -1

          // Keep in bounds
          newX = Math.max(0, Math.min(canvas.width, newX))
          newY = Math.max(0, Math.min(canvas.height, newY))

          return {
            ...particle,
            x: newX,
            y: newY
          }
        })

        // Draw particles
        updatedParticles.forEach(particle => {
          ctx.save()
          ctx.globalAlpha = particle.opacity
          
          // Create glow effect
          ctx.shadowColor = particle.color
          ctx.shadowBlur = 15
          ctx.fillStyle = particle.color
          
          switch (particle.type) {
            case 'dot':
              ctx.beginPath()
              ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
              ctx.fill()
              break
              
            case 'ring':
              ctx.beginPath()
              ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2)
              ctx.strokeStyle = particle.color
              ctx.lineWidth = 1
              ctx.stroke()
              break
              
            case 'cross':
              ctx.strokeStyle = particle.color
              ctx.lineWidth = 1
              ctx.beginPath()
              ctx.moveTo(particle.x - particle.size, particle.y)
              ctx.lineTo(particle.x + particle.size, particle.y)
              ctx.moveTo(particle.x, particle.y - particle.size)
              ctx.lineTo(particle.x, particle.y + particle.size)
              ctx.stroke()
              break
          }
          ctx.restore()
        })

        // Draw connections
        const newConnections: Connection[] = []
        for (let i = 0; i < updatedParticles.length; i++) {
          for (let j = i + 1; j < updatedParticles.length; j++) {
            const p1 = updatedParticles[i]
            const p2 = updatedParticles[j]
            const distance = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2)
            
            if (distance < 120) {
              const opacity = (120 - distance) / 120 * 0.3
              
              ctx.save()
              ctx.globalAlpha = opacity
              ctx.strokeStyle = '#6b21a8'
              ctx.lineWidth = 0.5
              ctx.shadowColor = '#8b5cf6'
              ctx.shadowBlur = 5
              
              ctx.beginPath()
              ctx.moveTo(p1.x, p1.y)
              ctx.lineTo(p2.x, p2.y)
              ctx.stroke()
              ctx.restore()
              
              newConnections.push({
                id: i * 1000 + j,
                particle1: p1,
                particle2: p2,
                opacity
              })
            }
          }
        }
        
        setConnections(newConnections)
        return updatedParticles
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 25%, #2d1b69 50%, #1a1a2e 75%, #0a0a0f 100%)' }}
    />
  )
}

export default TechParticleField
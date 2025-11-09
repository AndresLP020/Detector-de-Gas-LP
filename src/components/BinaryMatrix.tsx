'use client'

import { useState, useEffect, useRef } from 'react'

interface BinaryDigit {
  id: number
  x: number
  y: number
  value: string
  speed: number
  opacity: number
  size: number
}

const BinaryMatrix = () => {
  const [binaryDigits, setBinaryDigits] = useState<BinaryDigit[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const containerWidth = window.innerWidth
    const containerHeight = window.innerHeight
    
    // Generate binary digits arranged in a matrix pattern
    const initialDigits: BinaryDigit[] = []
    const columns = Math.floor(containerWidth / 30)
    const rows = Math.floor(containerHeight / 30)
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        initialDigits.push({
          id: row * columns + col,
          x: col * 30 + 15,
          y: row * 30 + 15,
          value: Math.random() > 0.5 ? '1' : '0',
          speed: Math.random() * 0.5 + 0.2,
          opacity: Math.random() * 0.3 + 0.1, // Much darker: reduced from 0.6+0.2 to 0.3+0.1
          size: 14
        })
      }
    }
    
    setBinaryDigits(initialDigits)

    // Animation loop - change values randomly
    const animationFrame = () => {
      setBinaryDigits(prev => prev.map(digit => {
        // Randomly change some digits much more frequently
        if (Math.random() > 0.94) { // Increased frequency from 0.98 to 0.94 (3x faster)
          return {
            ...digit,
            value: Math.random() > 0.5 ? '1' : '0',
            opacity: Math.random() * 0.4 + 0.1 // Reduced opacity range for darker numbers
          }
        }
        return digit
      }))
      
      setTimeout(() => requestAnimationFrame(animationFrame), 17) // Much faster updates: 17ms instead of 50ms (3x faster)
    }
    
    const animationId = requestAnimationFrame(animationFrame)
    
    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ 
        background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 25%, #2d1b69 50%, #1a1a2e 75%, #0a0a0f 100%)'
      }}
    >
      {/* Corner brackets like in the image */}
      <div className="absolute top-8 left-8 w-12 h-12">
        <div className="absolute top-0 left-0 w-3 h-px bg-white/40"></div>
        <div className="absolute top-0 left-0 w-px h-3 bg-white/40"></div>
        <div className="absolute bottom-0 left-0 w-3 h-px bg-white/40"></div>
        <div className="absolute bottom-0 left-0 w-px h-3 bg-white/40"></div>
      </div>
      
      <div className="absolute top-8 right-8 w-12 h-12">
        <div className="absolute top-0 right-0 w-3 h-px bg-white/40"></div>
        <div className="absolute top-0 right-0 w-px h-3 bg-white/40"></div>
        <div className="absolute bottom-0 right-0 w-3 h-px bg-white/40"></div>
        <div className="absolute bottom-0 right-0 w-px h-3 bg-white/40"></div>
      </div>
      
      <div className="absolute bottom-8 left-8 w-12 h-12">
        <div className="absolute top-0 left-0 w-3 h-px bg-white/40"></div>
        <div className="absolute top-0 left-0 w-px h-3 bg-white/40"></div>
        <div className="absolute bottom-0 left-0 w-3 h-px bg-white/40"></div>
        <div className="absolute bottom-0 left-0 w-px h-3 bg-white/40"></div>
      </div>
      
      <div className="absolute bottom-8 right-8 w-12 h-12">
        <div className="absolute top-0 right-0 w-3 h-px bg-white/40"></div>
        <div className="absolute top-0 right-0 w-px h-3 bg-white/40"></div>
        <div className="absolute bottom-0 right-0 w-3 h-px bg-white/40"></div>
        <div className="absolute bottom-0 right-0 w-px h-3 bg-white/40"></div>
      </div>

      {/* Binary Matrix Pattern */}
      {binaryDigits.map((digit) => (
        <div
          key={digit.id}
          className="absolute font-mono font-normal select-none"
          style={{
            left: digit.x,
            top: digit.y,
            fontSize: `${digit.size}px`,
            color: '#ffffff',
            opacity: digit.opacity,
          }}
        >
          {digit.value}
        </div>
      ))}

      {/* Central highlight area like in the image */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="font-mono text-white text-lg opacity-40">
          1 0 0
        </div>
      </div>

      {/* Bottom center numbers like in the image */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
        <div className="font-mono text-white/60 text-sm flex space-x-4 opacity-30">
          <span>1</span>
          <span>1</span>
          <span>0</span>
        </div>
      </div>

      {/* Side numbers */}
      <div className="absolute bottom-20 right-16">
        <div className="font-mono text-white/40 text-sm opacity-25">
          0
        </div>
      </div>
    </div>
  )
}

export default BinaryMatrix
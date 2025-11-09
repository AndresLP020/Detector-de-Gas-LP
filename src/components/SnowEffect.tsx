'use client'

import { useEffect, useState } from 'react'

interface Snowflake {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  drift: number
}

export default function SnowEffect() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([])

  useEffect(() => {
    const generateSnowflakes = () => {
      const flakes: Snowflake[] = []
      for (let i = 0; i < 60; i++) {
        flakes.push({
          id: i,
          x: Math.random() * 110 - 5, // Posición horizontal con margen
          size: Math.random() * 4 + 2, // Tamaño entre 2-6px
          duration: Math.random() * 8 + 6, // Duración entre 6-14s
          delay: Math.random() * 8, // Retraso inicial
          drift: Math.random() * 40 - 20 // Deriva horizontal -20px a 20px
        })
      }
      setSnowflakes(flakes)
    }

    generateSnowflakes()
    
    // Regenerar copos periódicamente
    const interval = setInterval(generateSnowflakes, 15000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-5">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute snowflake"
          style={{
            left: `${flake.x}%`,
            top: '-10px',
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animation: `snowfall-${flake.id} ${flake.duration}s ${flake.delay}s infinite linear`
          }}
        />
      ))}
      
      <style jsx>{`
        ${snowflakes.map(flake => `
          @keyframes snowfall-${flake.id} {
            0% {
              transform: translateY(-20px) translateX(0px) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 1;
            }
            100% {
              transform: translateY(calc(100vh + 20px)) translateX(${flake.drift}px) rotate(360deg);
              opacity: 0;
            }
          }
        `).join('')}
        
        .snowflake {
          background: radial-gradient(circle, 
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 255, 255, 0.9) 20%,
            rgba(255, 255, 255, 0.7) 40%,
            rgba(255, 255, 255, 0.4) 70%,
            transparent 100%
          );
          border-radius: 50%;
          box-shadow: 
            0 0 8px rgba(255, 255, 255, 0.5),
            0 0 16px rgba(255, 255, 255, 0.2);
        }
        
        .snowflake::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 120%;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          transform: translate(-50%, -50%);
          border-radius: 1px;
        }
        
        .snowflake::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 1px;
          height: 120%;
          background: linear-gradient(180deg, 
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          transform: translate(-50%, -50%);
          border-radius: 1px;
        }
      `}</style>
    </div>
  )
}
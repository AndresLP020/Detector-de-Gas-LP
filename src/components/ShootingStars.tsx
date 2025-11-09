'use client'

import { useEffect, useState } from 'react'

interface Star {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  length: number
}

export default function ShootingStars() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = []
      for (let i = 0; i < 10; i++) {
        newStars.push({
          id: i,
          x: -15 - Math.random() * 10, // Empiezan más lejos del extremo izquierdo
          y: Math.random() * 60, // Altura aleatoria en la parte superior
          size: Math.random() * 1 + 0.5,
          duration: Math.random() * 3 + 3, // Más lento: 3-6 segundos
          delay: Math.random() * 10,
          length: Math.random() * 40 + 60
        })
      }
      setStars(newStars)
    }

    generateStars()
    
    const interval = setInterval(generateStars, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute shooting-star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.length}px`,
              height: `2px`,
              transform: `rotate(15deg)`, // Ángulo más suave para movimiento horizontal
              animation: `shootingStar ${star.duration}s ${star.delay}s infinite ease-in-out` // Cambié a ease-in-out para movimiento más suave
            }}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes shootingStar {
          0% {
            opacity: 0;
            transform: rotate(15deg) translateX(-150px) translateY(-30px);
          }
          5% {
            opacity: 1;
            transform: rotate(15deg) translateX(-100px) translateY(-20px);
          }
          95% {
            opacity: 1;
            transform: rotate(15deg) translateX(calc(100vw + 150px)) translateY(calc(50vh));
          }
          100% {
            opacity: 0;
            transform: rotate(15deg) translateX(calc(100vw + 200px)) translateY(calc(60vh));
          }
        }
        
        .shooting-star {
          background: linear-gradient(-90deg,  /* Cambié de 90deg a -90deg para invertir la cola */
            rgba(168, 85, 247, 1) 0%,      /* Morado más saturado */
            rgba(147, 51, 234, 1) 20%,     /* Morado vibrante */
            rgba(126, 34, 206, 0.9) 40%,   /* Morado intenso */
            rgba(109, 40, 217, 0.7) 60%,   /* Morado medio */
            rgba(88, 28, 135, 0.4) 80%,    /* Morado oscuro */
            transparent 100%
          );
          border-radius: 50px;
          box-shadow: 
            0 0 8px rgba(168, 85, 247, 1),     /* Brillo más intenso */
            0 0 16px rgba(147, 51, 234, 0.8),  /* Halo morado */
            0 0 24px rgba(126, 34, 206, 0.6),  /* Resplandor exterior */
            0 0 32px rgba(109, 40, 217, 0.4);  /* Aura sutil */
        }
        
        .shooting-star::before {
          content: '';
          position: absolute;
          right: 0;  /* Cambié de left: 0 a right: 0 para que el núcleo esté al frente */
          top: 50%;
          width: 8px;
          height: 8px;
          background: radial-gradient(circle, 
            rgba(255, 255, 255, 1) 0%,      /* Centro blanco puro */
            rgba(233, 213, 255, 1) 20%,     /* Blanco-morado */
            rgba(196, 181, 253, 1) 40%,     /* Morado claro */
            rgba(168, 85, 247, 1) 70%,      /* Morado saturado */
            rgba(126, 34, 206, 0.8) 100%    /* Morado intenso borde */
          );
          border-radius: 50%;
          transform: translateY(-50%);
          box-shadow: 
            0 0 12px rgba(255, 255, 255, 0.9),   /* Brillo blanco central */
            0 0 20px rgba(168, 85, 247, 1),      /* Halo morado intenso */
            0 0 30px rgba(147, 51, 234, 0.8);    /* Resplandor exterior */
        }
      `}</style>
    </>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface EncryptedTextProps {
  text: string
  className?: string
}

const EncryptedText = ({ text, className = '' }: EncryptedTextProps) => {
  const [displayText, setDisplayText] = useState('')
  const [isDecrypting, setIsDecrypting] = useState(false)

  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'

  useEffect(() => {
    let interval: NodeJS.Timeout
    let currentIndex = 0
    
    const decrypt = () => {
      if (currentIndex <= text.length) {
        const decrypted = text.slice(0, currentIndex)
        const remaining = Array.from({ length: text.length - currentIndex }, () => 
          characters[Math.floor(Math.random() * characters.length)]
        ).join('')
        
        setDisplayText(decrypted + remaining)
        currentIndex++
      } else {
        clearInterval(interval)
        setIsDecrypting(false)
      }
    }

    const startDecryption = () => {
      setIsDecrypting(true)
      currentIndex = 0
      interval = setInterval(decrypt, 100)
    }

    startDecryption()

    return () => clearInterval(interval)
  }, [text, characters])

  return (
    <motion.span
      className={`font-mono text-xs ${className} ${isDecrypting ? 'animate-pulse' : ''}`}
      animate={{
        color: isDecrypting ? '#00d4ff' : '#6b7280',
        textShadow: isDecrypting 
          ? '0 0 10px rgba(0, 212, 255, 0.8)' 
          : '0 0 0px rgba(0, 212, 255, 0)',
      }}
      transition={{ duration: 0.3 }}
    >
      {displayText}
    </motion.span>
  )
}

export default EncryptedText
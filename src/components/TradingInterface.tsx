'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const TradingInterface = () => {
  const [systemVersion, setSystemVersion] = useState('3.2')
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [activeSensors, setActiveSensors] = useState(6)
  const [gasLevel, setGasLevel] = useState(0.02)
  const [smokeLevel, setSmokeLevel] = useState(0.01)
  const [systemStatus, setSystemStatus] = useState('SEGURO')

  useEffect(() => {
    const interval = setInterval(() => {
      setIsMonitoring(prev => !prev)
      setActiveSensors(prev => Math.floor(Math.random() * 2) + 5)
      setGasLevel(prev => Math.max(0, prev + (Math.random() - 0.5) * 0.01))
      setSmokeLevel(prev => Math.max(0, prev + (Math.random() - 0.5) * 0.005))
      
      // Determinar estado del sistema basado en niveles
      const newGasLevel = gasLevel + (Math.random() - 0.5) * 0.01
      const newSmokeLevel = smokeLevel + (Math.random() - 0.5) * 0.005
      
      if (newGasLevel > 0.1 || newSmokeLevel > 0.05) {
        setSystemStatus('ALERTA')
      } else if (newGasLevel > 0.05 || newSmokeLevel > 0.03) {
        setSystemStatus('PRECAUCIÓN')
      } else {
        setSystemStatus('SEGURO')
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [gasLevel, smokeLevel])

  // Función para obtener el color del estado
  const getStatusColor = () => {
    switch(systemStatus) {
      case 'ALERTA': return 'text-red-400'
      case 'PRECAUCIÓN': return 'text-yellow-400'
      default: return 'text-green-400'
    }
  }

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Central AI Core Interface */}
        <div className="relative flex items-center justify-center min-h-[600px]">
          
          {/* Main AI Core Display */}
          <motion.div
            className="relative w-80 h-80 border-2 border-glow-cyan/50 rounded-lg bg-primary-100/20 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Header */}
            <div className="absolute -top-6 left-0 right-0 text-center">
              <span className="text-xs text-green-400 bg-primary-50 px-3 py-1 rounded">
                SAFEGUARD PRO SYSTEM v{systemVersion}
              </span>
            </div>

            {/* Core Interface */}
            <div className="p-6 h-full flex flex-col items-center justify-center">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-white mb-2">Sistema de Monitoreo</h3>
                <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                  <span>ESTADO</span>
                  <span>•</span>
                  <span className={getStatusColor()}>{systemStatus}</span>
                </div>
              </div>

              {/* Central Control Interface */}
              <motion.div
                className={`relative w-32 h-32 rounded-full border flex items-center justify-center ${
                  systemStatus === 'ALERTA' 
                    ? 'border-red-400/50 bg-red-400/10' 
                    : systemStatus === 'PRECAUCIÓN'
                    ? 'border-yellow-400/50 bg-yellow-400/10'
                    : 'border-green-400/50 bg-green-400/10'
                }`}
                animate={{ 
                  boxShadow: isMonitoring 
                    ? systemStatus === 'ALERTA'
                      ? "0 0 40px rgba(239, 68, 68, 0.6)"
                      : systemStatus === 'PRECAUCIÓN'
                      ? "0 0 40px rgba(245, 158, 11, 0.6)"
                      : "0 0 40px rgba(34, 197, 94, 0.6)"
                    : systemStatus === 'ALERTA'
                    ? "0 0 20px rgba(239, 68, 68, 0.3)"
                    : systemStatus === 'PRECAUCIÓN'
                    ? "0 0 20px rgba(245, 158, 11, 0.3)"
                    : "0 0 20px rgba(34, 197, 94, 0.3)"
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Monitoring Animation */}
                <motion.div
                  className={`absolute inset-0 rounded-full border-2 ${
                    systemStatus === 'ALERTA' 
                      ? 'border-red-400/30' 
                      : systemStatus === 'PRECAUCIÓN'
                      ? 'border-yellow-400/30'
                      : 'border-green-400/30'
                  }`}
                  animate={{ 
                    scale: isMonitoring ? [1, 1.3, 1] : 1,
                    opacity: isMonitoring ? [0.8, 0.2, 0.8] : 0.5
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Center Shield Icon */}
                <div className="relative text-3xl">
                  {systemStatus === 'ALERTA' ? '🚨' : systemStatus === 'PRECAUCIÓN' ? '⚠️' : '🛡️'}
                </div>
              </motion.div>

              {/* Status Indicators */}
              <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                <div className="text-center">
                  <div className="text-green-400 font-mono">{gasLevel.toFixed(3)}</div>
                  <div className="text-gray-400">GAS LP (ppm)</div>
                </div>
                <div className="text-center">
                  <div className="text-blue-400 font-mono">{smokeLevel.toFixed(3)}</div>
                  <div className="text-gray-400">HUMO (ppm)</div>
                </div>
                <div className="text-center">
                  <div className="text-purple-400 font-mono">{activeSensors}</div>
                  <div className="text-gray-400">SENSORES</div>
                </div>
                <div className="text-center">
                  <div className="text-cyan-400 font-mono">24/7</div>
                  <div className="text-gray-400">MONITOREO</div>
                </div>
              </div>
            </div>

            {/* Monitoring Line Effect */}
            {isMonitoring && (
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent ${
                  systemStatus === 'ALERTA' 
                    ? 'via-red-400/20' 
                    : systemStatus === 'PRECAUCIÓN'
                    ? 'via-yellow-400/20'
                    : 'via-green-400/20'
                }`}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 3, ease: "linear" }}
              />
            )}
          </motion.div>

          {/* Side Panels - Left */}
          <motion.div
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-24 h-24 border border-orange-400/30 rounded bg-primary-100/20 backdrop-blur-md flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="text-xs text-orange-400 mb-1">COCINA</div>
            <div className="w-8 h-8 border border-orange-400/50 rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-orange-400/30 rounded animate-pulse"></div>
            </div>
          </motion.div>

          {/* Side Panels - Right */}
          <motion.div
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-24 h-24 border border-blue-400/30 rounded bg-primary-100/20 backdrop-blur-md flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="text-xs text-blue-400 mb-1">SALA</div>
            <div className="w-8 h-8 border border-blue-400/50 rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-blue-400/30 rounded animate-pulse"></div>
            </div>
          </motion.div>

          {/* Sensor Zones */}
          {[
            { position: 'top-left', label: 'ZONA 1', color: 'green' },
            { position: 'top-right', label: 'ZONA 2', color: 'green' },
            { position: 'bottom-left', label: 'ZONA 3', color: 'yellow' },
            { position: 'bottom-right', label: 'ZONA 4', color: 'green' },
          ].map((zone, index) => (
            <motion.div
              key={zone.position}
              className={`absolute w-16 h-16 border rounded ${
                zone.color === 'green' 
                  ? 'border-green-400/20' 
                  : zone.color === 'yellow'
                  ? 'border-yellow-400/20'
                  : 'border-red-400/20'
              }`}
              style={{
                [zone.position.includes('top') ? 'top' : 'bottom']: '20px',
                [zone.position.includes('left') ? 'left' : 'right']: '20px',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  zone.color === 'green' 
                    ? 'bg-green-400/50' 
                    : zone.color === 'yellow'
                    ? 'bg-yellow-400/50'
                    : 'bg-red-400/50'
                }`}></div>
                <div className={`text-xs mt-1 ${
                  zone.color === 'green' 
                    ? 'text-green-400' 
                    : zone.color === 'yellow'
                    ? 'text-yellow-400'
                    : 'text-red-400'
                }`}>{zone.label}</div>
              </div>
            </motion.div>
          ))}

          {/* System ID */}
          <motion.div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-xs text-center">
              <div className="text-green-400 font-mono mb-1">
                SG-Pro-2024-LP-{systemVersion}
              </div>
              <div className="text-gray-400">SISTEMA ID</div>
            </div>
          </motion.div>

          {/* Safety Label */}
          <motion.div
            className="absolute top-4 right-4 text-xs text-gray-400 tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            SEGURIDAD
          </motion.div>
        </div>

        {/* Feature Description */}
        <motion.div
          className="text-center mt-20 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Sistema Inteligente de Detección
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Nuestro avanzado sistema de sensores monitorea continuamente los niveles de gas LP y humo,
            detecta fugas con precisión milimétrica y activa alertas automáticas para prevenir incendios.
            Protección 24/7 para tu hogar y negocio con tecnología de vanguardia.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default TradingInterface
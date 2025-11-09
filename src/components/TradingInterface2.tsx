'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface TradingData {
  symbol: string
  price: number
  change: number
  trend: 'up' | 'down'
}

const TradingInterface = () => {
  const [tradingData, setTradingData] = useState<TradingData[]>([
    { symbol: 'BITCOIN', price: 67234.12, change: 2.5, trend: 'up' },
    { symbol: 'ETHEREUM', price: 2834.67, change: -1.2, trend: 'down' },
  ])

  const [isScanning, setIsScanning] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setTradingData(prev => prev.map(item => ({
        ...item,
        price: item.price + (Math.random() - 0.5) * 100,
        change: item.change + (Math.random() - 0.5) * 0.5,
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })))
    }, 3000)

    const scanInterval = setInterval(() => {
      setIsScanning(prev => !prev)
    }, 2000)

    return () => {
      clearInterval(interval)
      clearInterval(scanInterval)
    }
  }, [])

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Central AI Core Interface */}
        <div className="flex items-center justify-center mb-16">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Main AI Core Container */}
            <div className="relative w-80 h-80 border-2 border-glow-cyan/50 rounded-lg bg-primary-100/20 backdrop-blur-md flex items-center justify-center glow-border">
              
              {/* Core Header */}
              <div className="absolute top-4 left-4 right-4">
                <div className="flex items-center justify-between text-xs text-glow-cyan">
                  <span>BLACKALGO AI CORE 16.4</span>
                  <span className="animate-pulse">●</span>
                </div>
              </div>

              {/* Central AI Circle */}
              <motion.div
                className="w-32 h-32 rounded-full border-2 border-glow-cyan bg-glow-cyan/10 flex items-center justify-center relative"
                animate={{ 
                  boxShadow: [
                    '0 0 20px rgba(0, 212, 255, 0.5)',
                    '0 0 40px rgba(0, 212, 255, 0.8)',
                    '0 0 20px rgba(0, 212, 255, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* Inner rotating elements */}
                <motion.div
                  className="absolute w-20 h-20 border border-glow-cyan/50 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute w-12 h-12 border border-glow-cyan/30 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Center dot */}
                <div className="w-4 h-4 bg-glow-cyan rounded-full animate-pulse" />
              </motion.div>

              {/* Side panels */}
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <div className="space-y-2">
                  {['BALANCE', 'STRATEGY', 'SIGNALS'].map((label, i) => (
                    <motion.div
                      key={label}
                      className="w-16 h-8 border border-glow-cyan/30 rounded bg-primary-200/30 flex items-center justify-center text-xs text-glow-cyan scan-line"
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: isScanning ? 1 : 0.3 }}
                      transition={{ delay: i * 0.2 }}
                    >
                      {label}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="space-y-2">
                  {['EXECUTION', 'PROFIT', 'DATA'].map((label, i) => (
                    <motion.div
                      key={label}
                      className="w-16 h-8 border border-glow-cyan/30 rounded bg-primary-200/30 flex items-center justify-center text-xs text-glow-cyan scan-line"
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: isScanning ? 1 : 0.3 }}
                      transition={{ delay: i * 0.2 + 0.5 }}
                    >
                      {label}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom status */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                <motion.div
                  className="px-4 py-1 border border-glow-green/50 rounded text-xs text-glow-green bg-glow-green/10"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ACTIVE • MONITORING
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trading Data Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Bitcoin Panel */}
          <motion.div
            className="border border-glow-cyan/30 rounded-lg bg-primary-100/20 backdrop-blur-md p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
                  ₿
                </div>
                <div>
                  <h3 className="text-white font-semibold">BITCOIN</h3>
                  <p className="text-gray-400 text-sm">BTC/USD</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">
                  ${tradingData[0].price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className={`text-sm ${tradingData[0].trend === 'up' ? 'text-glow-green' : 'text-red-400'}`}>
                  {tradingData[0].trend === 'up' ? '+' : ''}{tradingData[0].change.toFixed(2)}%
                </div>
              </div>
            </div>
            
            {/* Mini chart visualization */}
            <div className="h-20 bg-primary-200/20 rounded mb-4 flex items-end space-x-1 px-2 py-2">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-2 rounded-sm ${tradingData[0].trend === 'up' ? 'bg-glow-green' : 'bg-red-400'}`}
                  style={{ height: `${Math.random() * 60 + 20}%` }}
                  animate={{ scaleY: [0.8, 1, 0.9, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-400">24h High: $68,234</span>
              <span className="text-gray-400">24h Low: $65,891</span>
            </div>
          </motion.div>

          {/* Ethereum Panel */}
          <motion.div
            className="border border-glow-cyan/30 rounded-lg bg-primary-100/20 backdrop-blur-md p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
                  Ξ
                </div>
                <div>
                  <h3 className="text-white font-semibold">ETHEREUM</h3>
                  <p className="text-gray-400 text-sm">ETH/USD</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">
                  ${tradingData[1].price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className={`text-sm ${tradingData[1].trend === 'up' ? 'text-glow-green' : 'text-red-400'}`}>
                  {tradingData[1].trend === 'up' ? '+' : ''}{tradingData[1].change.toFixed(2)}%
                </div>
              </div>
            </div>
            
            {/* Mini chart visualization */}
            <div className="h-20 bg-primary-200/20 rounded mb-4 flex items-end space-x-1 px-2 py-2">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-2 rounded-sm ${tradingData[1].trend === 'up' ? 'bg-glow-green' : 'bg-red-400'}`}
                  style={{ height: `${Math.random() * 60 + 20}%` }}
                  animate={{ scaleY: [0.9, 1, 0.8, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-400">24h High: $2,891</span>
              <span className="text-gray-400">24h Low: $2,756</span>
            </div>
          </motion.div>
        </div>

        {/* Status Message */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="inline-block px-6 py-3 border border-glow-cyan/30 rounded-lg bg-primary-100/20 backdrop-blur-md">
            <p className="text-gray-300 text-sm mb-2">
              AI Status: <span className="text-glow-green">ACTIVE</span>
            </p>
            <p className="text-xs text-gray-400">
              Continuously analyzing market conditions and executing optimal trades
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TradingInterface
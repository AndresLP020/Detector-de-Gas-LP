'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface TradingData {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume: string
  status: 'up' | 'down' | 'stable'
}

const TradingPanels = () => {
  const [tradingData, setTradingData] = useState<TradingData[]>([
    {
      symbol: 'BTCUSDT',
      price: 97423.56,
      change: 1234.12,
      changePercent: 1.28,
      volume: '2.34B',
      status: 'up'
    },
    {
      symbol: 'ETHUSDT', 
      price: 3298.64,
      change: -45.23,
      changePercent: -1.35,
      volume: '1.87B',
      status: 'down'
    }
  ])

  const [activeChart, setActiveChart] = useState(0)
  const [chartData, setChartData] = useState<number[]>([])

  useEffect(() => {
    // Simulate real-time price updates
    const interval = setInterval(() => {
      setTradingData(prev => prev.map(data => ({
        ...data,
        price: data.price + (Math.random() - 0.5) * 100,
        change: data.change + (Math.random() - 0.5) * 50,
        changePercent: data.changePercent + (Math.random() - 0.5) * 0.5,
        status: Math.random() > 0.5 ? 'up' : 'down'
      })))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Generate chart data
    const data = Array.from({ length: 20 }, () => Math.random() * 100 + 50)
    setChartData(data)

    const chartInterval = setInterval(() => {
      setChartData(prev => [...prev.slice(1), Math.random() * 100 + 50])
    }, 1000)

    return () => clearInterval(chartInterval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Left Trading Panel */}
      <motion.div
        className="absolute left-4 top-1/3 w-80 h-96 bg-primary-100/90 border border-glow-cyan/30 rounded-lg backdrop-blur-md overflow-hidden pointer-events-auto"
        initial={{ x: -400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="p-4 border-b border-glow-cyan/20">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-glow-green rounded-full animate-pulse"></div>
            <span className="text-sm text-white font-semibold">OxMe</span>
          </div>
          <div className="text-xs text-gray-400">
            <div>Symbol: BTCUSDT</div>
            <div>Open Date: 2025.02.12</div>
            <div>Close Date: 2025.02.13</div>
            <div>Lots: 0.25</div>
            <div>Entry price: $97,428.50</div>
            <div>Close price: $98,989.27</div>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-glow-cyan/10 border border-glow-cyan/30 rounded p-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">P&L:</span>
              <motion.span
                className="text-glow-green font-mono text-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                +$3,568
              </motion.span>
            </div>
          </div>

          {/* Mini Chart */}
          <div className="h-24 bg-primary-200/20 rounded relative overflow-hidden">
            <svg className="w-full h-full">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.1"/>
                </linearGradient>
              </defs>
              <motion.path
                d={`M 0,${chartData[0]} ${chartData.map((point, i) => 
                  `L ${(i / (chartData.length - 1)) * 100},${point}`
                ).join(' ')}`}
                fill="none"
                stroke="#00d4ff"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{ transformOrigin: 'center', transform: 'scale(3, 0.8)' }}
              />
            </svg>

            {/* Scanning line */}
            <motion.div
              className="absolute top-0 w-0.5 h-full bg-glow-cyan/50"
              animate={{ x: [0, 300, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Right Trading Panel */}
      <motion.div
        className="absolute right-4 top-1/4 w-72 h-80 bg-primary-100/90 border border-glow-cyan/30 rounded-lg backdrop-blur-md pointer-events-auto"
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="p-4">
          <div className="text-center mb-6">
            <div className="text-glow-cyan text-2xl font-bold mb-2">+1.78%</div>
            <div className="text-xs text-gray-400">Jan &apos;20</div>
            <div className="text-xs text-glow-cyan">Price change of Total</div>
          </div>

          {/* Performance Chart */}
          <div className="h-32 bg-primary-200/20 rounded relative mb-4">
            <svg className="w-full h-full">
              <motion.polyline
                points={chartData.slice(0, 15).map((point, i) => 
                  `${(i / 14) * 100},${100 - (point / 150) * 100}`
                ).join(' ')}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
              />
              
              {/* Gradient fill */}
              <motion.polygon
                points={`0,100 ${chartData.slice(0, 15).map((point, i) => 
                  `${(i / 14) * 100},${100 - (point / 150) * 100}`
                ).join(' ')} 100,100`}
                fill="url(#performanceGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ duration: 1, delay: 1 }}
              />
              
              <defs>
                <linearGradient id="performanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Time Scale */}
          <div className="flex justify-between text-xs text-gray-400 mb-4">
            <span>All</span>
            <span>YTD</span>
            <span>5M</span>
            <span>6M</span>
            <span>1Y</span>
          </div>
        </div>
      </motion.div>

      {/* Bottom Data Stream */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8 pointer-events-auto"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        {tradingData.map((data, index) => (
          <motion.div
            key={data.symbol}
            className="bg-primary-100/80 border border-glow-cyan/30 rounded-lg p-4 backdrop-blur-md min-w-[200px]"
            whileHover={{ scale: 1.05, borderColor: 'rgba(0, 212, 255, 0.8)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">{data.symbol}</span>
              <motion.div
                className={`w-2 h-2 rounded-full ${
                  data.status === 'up' ? 'bg-glow-green' : 'bg-red-500'
                }`}
                animate={{ 
                  scale: data.status === 'up' ? [1, 1.5, 1] : [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
            
            <div className="text-xl font-mono text-white mb-1">
              ${data.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            
            <div className={`text-sm flex items-center space-x-2 ${
              data.status === 'up' ? 'text-glow-green' : 'text-red-400'
            }`}>
              <span>{data.status === 'up' ? '↗' : '↘'}</span>
              <span>{data.changePercent.toFixed(2)}%</span>
              <span className="text-gray-400">Vol: {data.volume}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default TradingPanels
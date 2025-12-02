'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface SensorData {
  conectado: boolean
  estado: string
  sensores: {
    MQ2A: { base: number, raw: number, nivel: number }
    MQ2B: { base: number, raw: number, nivel: number }
    MQ7: { base: number, raw: number, nivel: number }
  }
  temperatura: number
  nivel: 'normal' | 'precaucion' | 'peligro'
  nivelMaximo: number
  timestamp: Date
  ultimaLectura: string | null
  puerto: string | null
}

interface Props {
  data: SensorData[]
  currentReading: SensorData
}

export default function RealTimeChart({ data, currentReading }: Props) {
  
  // Preparar datos para el gráfico
  const chartData = data.slice().reverse().slice(-50).map((item, index) => ({
    time: item.timestamp.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    }),
    MQ2A: item.sensores?.MQ2A?.nivel ?? null,
    MQ2B: item.sensores?.MQ2B?.nivel ?? null,
    MQ7: item.sensores?.MQ7?.nivel ?? null,
    nivelMaximo: item.nivelMaximo,
    temperatura: item.temperatura,
    estado: item.estado,
    nivel: item.nivel
  }))

  // Calcular tendencia
  const getTrend = () => {
    if (data.length < 2) return 'stable'
    const recent = data.slice(0, 5)
    const older = data.slice(5, 10)
    if (recent.length === 0 || older.length === 0) return 'stable'
    const recentAvg = recent.reduce((sum, item) => sum + item.nivelMaximo, 0) / recent.length
    const olderAvg = older.reduce((sum, item) => sum + item.nivelMaximo, 0) / older.length
    const diff = recentAvg - olderAvg
    if (Math.abs(diff) < 2) return 'stable'
    return diff > 0 ? 'up' : 'down'
  }

  const trend = getTrend()

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-red-400" />
      case 'down': return <TrendingDown className="w-4 h-4 text-green-400" />
      default: return <Minus className="w-4 h-4 text-blue-400" />
    }
  }

  const getTrendText = () => {
    switch (trend) {
      case 'up': return 'Tendencia al alza'
      case 'down': return 'Tendencia a la baja' 
      default: return 'Tendencia estable'
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-red-400'
      case 'down': return 'text-green-400'
      default: return 'text-blue-400'
    }
  }

  // Custom tooltip para el gráfico
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-slate-300 text-sm mb-1">{`Tiempo: ${label}`}</p>
          <p className="text-white font-semibold">Estado: {data.estado}</p>
          <p className="text-orange-300">Temperatura: {data.temperatura}°C</p>
          <p className="text-red-300">Nivel Máximo: {data.nivelMaximo}</p>
          <div className="text-xs mt-2">
            <span className="font-bold text-blue-300">MQ2A:</span> {data.MQ2A} | 
            <span className="font-bold text-blue-300">MQ2B:</span> {data.MQ2B} | 
            <span className="font-bold text-blue-300">MQ7:</span> {data.MQ7}
          </div>
          <div className={`text-xs mt-2 px-2 py-1 rounded ${
            data.nivel === 'peligro' ? 'bg-red-500/20 text-red-300' :
            data.nivel === 'precaucion' ? 'bg-yellow-500/20 text-yellow-300' :
            'bg-green-500/20 text-green-300'
          }`}>
            {data.nivel.toUpperCase()}
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Monitoreo en Tiempo Real</h2>
        <div className="flex items-center gap-2">
          {getTrendIcon()}
          <span className={`text-sm ${getTrendColor()}`}>
            {getTrendText()}
          </span>
        </div>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3 text-center">
          <div className="text-xs text-primary-300 mb-1">Lecturas</div>
          <div className="text-lg font-bold text-white">{data.length}</div>
        </div>
        <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3 text-center">
          <div className="text-xs text-primary-300 mb-1">Promedio Nivel Máx</div>
          <div className="text-lg font-bold text-primary-200">
            {data.length > 0 ? Math.round(data.reduce((sum, item) => sum + item.nivelMaximo, 0) / data.length) : 0}
          </div>
        </div>
        <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3 text-center">
          <div className="text-xs text-primary-300 mb-1">Promedio Temp</div>
          <div className="text-lg font-bold text-orange-300">
            {data.length > 0 ? Math.round(data.reduce((sum, item) => sum + item.temperatura, 0) / data.length) : 0}°C
          </div>
        </div>
        <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3 text-center">
          <div className="text-xs text-primary-300 mb-1">Máximo Nivel</div>
          <div className="text-lg font-bold text-orange-300">
            {data.length > 0 ? Math.max(...data.map(item => item.nivelMaximo)) : 0}
          </div>
        </div>
      </div>

      {/* Gráfico */}
      <div className="h-64">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              
              <XAxis 
                dataKey="time" 
                stroke="#9CA3AF"
                fontSize={12}
                interval="preserveStartEnd"
              />
              
              <YAxis 
                stroke="#9CA3AF"
                fontSize={12}
              />
              
              <Tooltip content={<CustomTooltip />} />
              
              {/* Líneas de los sensores */}
              <Line type="monotone" dataKey="MQ2A" stroke="#3B82F6" strokeWidth={2} dot={false} name="MQ2A" />
              <Line type="monotone" dataKey="MQ2B" stroke="#F59E0B" strokeWidth={2} dot={false} name="MQ2B" />
              <Line type="monotone" dataKey="MQ7" stroke="#EF4444" strokeWidth={2} dot={false} name="MQ7" />
              <Line type="monotone" dataKey="nivelMaximo" stroke="#10B981" strokeWidth={3} dot={false} name="Nivel Máx" />
              
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p>Esperando datos del sensor...</p>
              <p className="text-sm">Conecta tu Arduino para ver el gráfico</p>
            </div>
          </div>
        )}
      </div>

      {/* Leyenda */}
      <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-xs text-slate-400">Normal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-xs text-slate-400">Precaución</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-xs text-slate-400">Peligro</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-blue-500"></div>
          <span className="text-xs text-slate-400">Valor Base</span>
        </div>
      </div>
      
    </div>
  )
}
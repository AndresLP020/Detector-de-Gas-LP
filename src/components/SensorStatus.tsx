'use client'

import { motion } from 'framer-motion'
import { RefreshCw, Wifi, WifiOff, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react'

interface SensorData {
  conectado: boolean
  valorActual: number
  valorBase: number | null
  diferencia: number
  nivel: 'normal' | 'precaucion' | 'peligro'
  timestamp: Date
  ultimaLectura: string | null
  puerto: string | null
}

interface ConnectionStatus {
  connected: boolean
  port?: string | null
  message: string
}

interface Props {
  sensorData: SensorData
  connectionStatus: ConnectionStatus
  onRefresh: () => void
}

export default function SensorStatus({ sensorData, connectionStatus, onRefresh }: Props) {
  const getRiskColor = (nivel: string) => {
    switch (nivel) {
      case 'peligro': return 'text-red-400 bg-red-500/20 border-red-500'
      case 'precaucion': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500'
      default: return 'text-green-400 bg-green-500/20 border-green-500'
    }
  }

  const getRiskIcon = (nivel: string) => {
    switch (nivel) {
      case 'peligro': return <AlertCircle className="w-5 h-5" />
      case 'precaucion': return <AlertTriangle className="w-5 h-5" />
      default: return <CheckCircle2 className="w-5 h-5" />
    }
  }

  const getRiskText = (nivel: string) => {
    switch (nivel) {
      case 'peligro': return 'PELIGRO'
      case 'precaucion': return 'PRECAUCIÓN'
      default: return 'NORMAL'
    }
  }

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Estado del Sensor</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          className="p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Estado de Conexión */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          {connectionStatus.connected ? (
            <div className="flex items-center gap-2 text-green-400">
              <Wifi className="w-4 h-4" />
              <span className="text-sm">Servidor Conectado</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-red-400">
              <WifiOff className="w-4 h-4" />
              <span className="text-sm">Servidor Desconectado</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {sensorData.conectado ? (
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Arduino Conectado</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-orange-400">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span className="text-sm">Arduino Desconectado</span>
            </div>
          )}
          {sensorData.puerto && (
            <span className="text-xs text-slate-400">({sensorData.puerto})</span>
          )}
        </div>
        
        <p className="text-xs text-slate-400 mt-1">{connectionStatus.message}</p>
      </div>

      {/* Lecturas Actuales */}
      <div className="space-y-4">
        
        {/* Nivel de Riesgo */}
        <div className={`p-4 rounded-lg border ${getRiskColor(sensorData.nivel)}`}>
          <div className="flex items-center gap-3 mb-2">
            {getRiskIcon(sensorData.nivel)}
            <span className="font-semibold">
              {getRiskText(sensorData.nivel)}
            </span>
          </div>
          
          {sensorData.diferencia > 0 && (
            <p className="text-sm opacity-90">
              +{sensorData.diferencia} puntos sobre el valor base
            </p>
          )}
        </div>

        {/* Valores */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3">
            <div className="text-xs text-primary-300 mb-1">Valor Actual</div>
            <div className="text-2xl font-bold text-white">
              {sensorData.valorActual}
            </div>
          </div>
          
          <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3">
            <div className="text-xs text-primary-300 mb-1">Valor Base</div>
            <div className="text-2xl font-bold text-primary-200">
              {sensorData.valorBase ?? '---'}
            </div>
          </div>
        </div>

        {/* Diferencia */}
        {sensorData.valorBase !== null && (
          <div className="bg-black/20 backdrop-blur-sm border border-primary-400/20 rounded-lg p-3">
            <div className="text-xs text-primary-300 mb-1">Diferencia</div>
            <div className={`text-xl font-bold ${
              sensorData.diferencia >= 60 ? 'text-red-400' :
              sensorData.diferencia >= 15 ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              {sensorData.diferencia > 0 ? '+' : ''}{sensorData.diferencia}
            </div>
          </div>
        )}

        {/* Última Actualización */}
        <div className="pt-2 border-t border-slate-600">
          <div className="text-xs text-slate-400">Última lectura</div>
          <div className="text-sm text-slate-300">
            {formatTimestamp(sensorData.timestamp)}
          </div>
          
          {sensorData.ultimaLectura && (
            <div className="text-xs text-slate-500 mt-1 font-mono bg-slate-800 rounded px-2 py-1">
              {sensorData.ultimaLectura}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
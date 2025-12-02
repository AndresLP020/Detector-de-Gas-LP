'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { io, Socket } from 'socket.io-client'
import SensorStatus from './SensorStatus'
import RealTimeChart from './RealTimeChart'
import AlertPanel from './AlertPanel'
import ConfigPanel from './ConfigPanel'
import DataHistory from './DataHistory'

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

interface Alert {
  id: string
  tipo: 'precaucion' | 'peligro'
  mensaje: string
  valorActual: number
  valorBase: number
  diferencia: number
  timestamp: Date
}

interface ConnectionStatus {
  connected: boolean
  port?: string | null
  message: string
}

export default function GasSensorDashboard() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [sensorData, setSensorData] = useState<SensorData>({
    conectado: false,
    estado: 'CALENTANDO',
    sensores: {
      MQ2A: { base: 0, raw: 0, nivel: 0 },
      MQ2B: { base: 0, raw: 0, nivel: 0 },
      MQ7: { base: 0, raw: 0, nivel: 0 }
    },
    temperatura: 0,
    nivel: 'normal',
    nivelMaximo: 0,
    timestamp: new Date(),
    ultimaLectura: null,
    puerto: null
  })
  
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({
    connected: false,
    message: 'Iniciando conexión...'
  })
  
  const [historicalData, setHistoricalData] = useState<SensorData[]>([])

  // Conexión Socket.IO
  useEffect(() => {
    console.log('🔌 Conectando al backend...')
    
    const newSocket = io('http://localhost:3001', {
      transports: ['websocket', 'polling']
    })

    newSocket.on('connect', () => {
      console.log('✅ Conectado al servidor')
      setConnectionStatus({
        connected: true,
        message: 'Conectado al servidor'
      })
    })

    newSocket.on('disconnect', () => {
      console.log('❌ Desconectado del servidor')
      setConnectionStatus({
        connected: false,
        message: 'Desconectado del servidor'
      })
    })

    // Recibir datos del sensor en tiempo real
    newSocket.on('sensorData', (data: SensorData) => {
      console.log('📡 Datos del sensor:', data)
      
      const processedData = {
        ...data,
        timestamp: new Date(data.timestamp)
      }
      
      setSensorData(processedData)
      
      // Agregar a histórico (mantener últimos 100 registros)
      setHistoricalData(prev => {
        const updated = [processedData, ...prev].slice(0, 100)
        return updated
      })
    })

    // Recibir alertas
    newSocket.on('alert', (alertData: Omit<Alert, 'id'>) => {
      console.log('🚨 Alerta recibida:', alertData)
      
      const alert: Alert = {
        ...alertData,
        id: Date.now().toString(),
        timestamp: new Date(alertData.timestamp)
      }
      
      setAlerts(prev => [alert, ...prev].slice(0, 50))
      
      // Mostrar notificación del navegador
      if (Notification.permission === 'granted') {
        new Notification(`Alerta de Gas - ${alert.tipo.toUpperCase()}`, {
          body: alert.mensaje,
          icon: '/gas-icon.png'
        })
      }
    })

    // Estado de conexión del Arduino
    newSocket.on('connectionStatus', (status: ConnectionStatus) => {
      console.log('🔌 Estado Arduino:', status)
      setConnectionStatus(status)
    })

    newSocket.on('connect_error', (error) => {
      console.error('❌ Error de conexión:', error)
      setConnectionStatus({
        connected: false,
        message: 'Error de conexión al servidor'
      })
    })

    setSocket(newSocket)

    return () => {
      newSocket.disconnect()
    }
  }, [])

  // Solicitar permisos de notificación
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission()
      }
    }
  }, [])

  // Función para solicitar datos actuales
  const requestCurrentData = () => {
    if (socket) {
      socket.emit('requestSensorData')
    }
  }

  // Función para limpiar alertas
  const clearAlerts = () => {
    setAlerts([])
  }

  // Función para actualizar configuración
  const updateConfig = async (config: { umbralPrecaucion?: number, umbralPeligro?: number }) => {
    try {
      const response = await fetch('http://localhost:3001/api/sensor/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(config)
      })
      
      if (response.ok) {
        const result = await response.json()
        console.log('✅ Configuración actualizada:', result)
        return result
      } else {
        throw new Error('Error actualizando configuración')
      }
    } catch (error) {
      console.error('❌ Error:', error)
      throw error
    }
  }

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="bg-black/20 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            🛡️ Detector de Gas MQ-2
          </h1>
          <p className="text-primary-200">
            Monitoreo en tiempo real • Sistema de alertas automáticas
          </p>
        </div>
      </motion.div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Estado del Sensor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <SensorStatus 
            sensorData={sensorData}
            connectionStatus={connectionStatus}
            onRefresh={requestCurrentData}
          />
        </motion.div>

        {/* Gráfico en Tiempo Real */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <RealTimeChart 
            data={historicalData}
            currentReading={sensorData}
          />
        </motion.div>

      </div>

      {/* Segunda fila */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Panel de Alertas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <AlertPanel 
            alerts={alerts}
            onClearAlerts={clearAlerts}
          />
        </motion.div>

        {/* Panel de Configuración */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <ConfigPanel 
            onUpdateConfig={updateConfig}
            currentData={sensorData}
          />
        </motion.div>

      </div>

      {/* Histórico de Datos */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8"
      >
        <DataHistory 
          data={historicalData}
          sensorData={sensorData}
        />
      </motion.div>
    </div>
  )
}
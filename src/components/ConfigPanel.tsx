'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Save, RotateCcw, AlertTriangle, AlertCircle } from 'lucide-react'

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

interface Props {
  onUpdateConfig: (config: { umbralPrecaucion?: number, umbralPeligro?: number }) => Promise<any>
  currentData: SensorData
}

export default function ConfigPanel({ onUpdateConfig, currentData }: Props) {
  const [umbralPrecaucion, setUmbralPrecaucion] = useState(15)
  const [umbralPeligro, setUmbralPeligro] = useState(60)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const handleSave = async () => {
    setLoading(true)
    setMessage('')
    
    try {
      await onUpdateConfig({
        umbralPrecaucion,
        umbralPeligro
      })
      
      setMessage('Configuración guardada correctamente')
      setMessageType('success')
      
      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        setMessage('')
        setMessageType('')
      }, 3000)
      
    } catch (error) {
      setMessage('Error al guardar la configuración')
      setMessageType('error')
      
      setTimeout(() => {
        setMessage('')
        setMessageType('')
      }, 3000)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setUmbralPrecaucion(15)
    setUmbralPeligro(60)
    setMessage('Valores restablecidos a los predeterminados')
    setMessageType('success')
    
    setTimeout(() => {
      setMessage('')
      setMessageType('')
    }, 2000)
  }

  const validateInputs = () => {
    return umbralPrecaucion > 0 && 
           umbralPeligro > umbralPrecaucion && 
           umbralPrecaucion < 100 && 
           umbralPeligro < 200
  }

  const getCurrentLevel = () => {
    if (currentData.valorBase === null) return 'unknown'
    if (currentData.diferencia >= umbralPeligro) return 'peligro'
    if (currentData.diferencia >= umbralPrecaucion) return 'precaucion'
    return 'normal'
  }

  const currentLevel = getCurrentLevel()

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-5 h-5 text-blue-400" />
        <h2 className="text-xl font-semibold text-white">Configuración</h2>
      </div>

      {/* Vista previa del nivel actual */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-slate-300 mb-3">Estado Actual</h3>
        
        <div className={`p-4 rounded-lg border-2 ${
          currentLevel === 'peligro' ? 'border-red-500 bg-red-500/10' :
          currentLevel === 'precaucion' ? 'border-yellow-500 bg-yellow-500/10' :
          currentLevel === 'normal' ? 'border-green-500 bg-green-500/10' :
          'border-slate-500 bg-slate-500/10'
        }`}>
          
          <div className="flex items-center gap-3 mb-2">
            {currentLevel === 'peligro' && <AlertCircle className="w-5 h-5 text-red-400" />}
            {currentLevel === 'precaucion' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
            {currentLevel === 'normal' && <div className="w-5 h-5 rounded-full bg-green-400"></div>}
            {currentLevel === 'unknown' && <div className="w-5 h-5 rounded-full bg-slate-400"></div>}
            
            <span className={`font-semibold ${
              currentLevel === 'peligro' ? 'text-red-300' :
              currentLevel === 'precaucion' ? 'text-yellow-300' :
              currentLevel === 'normal' ? 'text-green-300' :
              'text-slate-300'
            }`}>
              {currentLevel === 'peligro' ? 'PELIGRO' :
               currentLevel === 'precaucion' ? 'PRECAUCIÓN' :
               currentLevel === 'normal' ? 'NORMAL' :
               'SIN CALIBRAR'}
            </span>
          </div>
          
          {currentData.valorBase !== null && (
            <div className="text-sm text-slate-300">
              Diferencia actual: <span className="font-mono">{currentData.diferencia}</span> puntos
            </div>
          )}
        </div>
      </div>

      {/* Configuración de umbrales */}
      <div className="space-y-4 mb-6">
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Umbral de Precaución
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              max="99"
              value={umbralPrecaucion}
              onChange={(e) => setUmbralPrecaucion(parseInt(e.target.value) || 0)}
              className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-yellow-500 focus:outline-none"
            />
            <div className="flex items-center gap-1 text-yellow-400">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">puntos</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Alerta cuando la diferencia supere este valor
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Umbral de Peligro
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={umbralPrecaucion + 1}
              max="199"
              value={umbralPeligro}
              onChange={(e) => setUmbralPeligro(parseInt(e.target.value) || 0)}
              className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-red-500 focus:outline-none"
            />
            <div className="flex items-center gap-1 text-red-400">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">puntos</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Alerta crítica cuando la diferencia supere este valor
          </p>
        </div>

      </div>

      {/* Validación visual */}
      <div className="mb-4">
        <div className="bg-slate-700/30 rounded-lg p-3">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Vista previa de umbrales</h4>
          
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-green-400">0 - {umbralPrecaucion - 1} puntos</span>
              <span className="text-green-300">Normal</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-yellow-400">{umbralPrecaucion} - {umbralPeligro - 1} puntos</span>
              <span className="text-yellow-300">Precaución</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-red-400">{umbralPeligro}+ puntos</span>
              <span className="text-red-300">Peligro</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mensaje de estado */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-4 p-3 rounded-lg text-sm ${
            messageType === 'success' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
            messageType === 'error' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
            'bg-blue-500/20 text-blue-300 border border-blue-500/30'
          }`}>
          {message}
        </motion.div>
      )}

      {/* Botones */}
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={!validateInputs() || loading}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:text-slate-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          <Save className="w-4 h-4" />
          {loading ? 'Guardando...' : 'Guardar'}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleReset}
          className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium py-2 px-4 rounded-lg transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>
      </div>

      {/* Información adicional */}
      <div className="mt-4 pt-4 border-t border-slate-600">
        <div className="text-xs text-slate-400 space-y-1">
          <p>• Los umbrales se aplican inmediatamente</p>
          <p>• Las alertas se envían por Telegram automáticamente</p>
          <p>• El umbral de peligro debe ser mayor al de precaución</p>
        </div>
      </div>

    </div>
  )
}
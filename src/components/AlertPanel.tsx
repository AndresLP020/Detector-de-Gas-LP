'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, AlertCircle, Trash2, Clock } from 'lucide-react'

interface Alert {
  id: string
  tipo: 'precaucion' | 'peligro'
  mensaje: string
  valorActual: number
  valorBase: number
  diferencia: number
  timestamp: Date
}

interface Props {
  alerts: Alert[]
  onClearAlerts: () => void
}

export default function AlertPanel({ alerts, onClearAlerts }: Props) {
  
  const getAlertIcon = (tipo: string) => {
    return tipo === 'peligro' ? 
      <AlertCircle className="w-5 h-5 text-red-400" /> :
      <AlertTriangle className="w-5 h-5 text-yellow-400" />
  }

  const getAlertColor = (tipo: string) => {
    return tipo === 'peligro' ?
      'border-red-500 bg-red-500/10' :
      'border-yellow-500 bg-yellow-500/10'
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit'
    })
  }

  const getTimeAgo = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    
    if (diffMins < 1) return 'Ahora mismo'
    if (diffMins < 60) return `Hace ${diffMins}m`
    
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `Hace ${diffHours}h`
    
    const diffDays = Math.floor(diffHours / 24)
    return `Hace ${diffDays}d`
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Panel de Alertas</h2>
        
        <div className="flex items-center gap-3">
          <div className="bg-slate-700/50 px-3 py-1 rounded-full">
            <span className="text-sm text-slate-300">{alerts.length} alertas</span>
          </div>
          
          {alerts.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClearAlerts}
              className="p-2 bg-slate-700/50 text-slate-400 rounded-lg hover:bg-red-600/20 hover:text-red-400 transition-colors"
              title="Limpiar todas las alertas"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-center">
          <div className="text-xs text-red-300 mb-1">Peligro</div>
          <div className="text-lg font-bold text-red-400">
            {alerts.filter(alert => alert.tipo === 'peligro').length}
          </div>
        </div>
        
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 text-center">
          <div className="text-xs text-yellow-300 mb-1">Precaución</div>
          <div className="text-lg font-bold text-yellow-400">
            {alerts.filter(alert => alert.tipo === 'precaucion').length}
          </div>
        </div>
        
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Total</div>
          <div className="text-lg font-bold text-white">
            {alerts.length}
          </div>
        </div>
      </div>

      {/* Lista de alertas */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-lg mb-1">No hay alertas</p>
            <p className="text-sm">El sistema está funcionando normalmente</p>
          </div>
        ) : (
          <AnimatePresence>
            {alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`p-4 border rounded-lg ${getAlertColor(alert.tipo)}`}
              >
                
                {/* Header de la alerta */}
                <div className="flex items-start gap-3 mb-3">
                  {getAlertIcon(alert.tipo)}
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-semibold text-sm ${
                        alert.tipo === 'peligro' ? 'text-red-300' : 'text-yellow-300'
                      }`}>
                        {alert.tipo.toUpperCase()}
                      </span>
                      
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        <span>{getTimeAgo(alert.timestamp)}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {alert.mensaje}
                    </p>
                  </div>
                </div>

                {/* Datos técnicos */}
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-800/50 rounded px-2 py-1">
                    <div className="text-slate-400">Actual</div>
                    <div className="text-white font-semibold">{alert.valorActual}</div>
                  </div>
                  
                  <div className="bg-slate-800/50 rounded px-2 py-1">
                    <div className="text-slate-400">Base</div>
                    <div className="text-blue-300 font-semibold">{alert.valorBase}</div>
                  </div>
                  
                  <div className="bg-slate-800/50 rounded px-2 py-1">
                    <div className="text-slate-400">Diferencia</div>
                    <div className={`font-semibold ${
                      alert.diferencia >= 60 ? 'text-red-300' : 'text-yellow-300'
                    }`}>
                      +{alert.diferencia}
                    </div>
                  </div>
                </div>

                {/* Timestamp completo */}
                <div className="mt-3 pt-3 border-t border-slate-600 text-xs text-slate-400">
                  {formatDate(alert.timestamp)} a las {formatTime(alert.timestamp)}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Footer con información */}
      {alerts.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-600">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Última alerta: {alerts.length > 0 ? formatTime(alerts[0].timestamp) : 'N/A'}
            </span>
            <span>
              Las alertas se envían automáticamente por Telegram
            </span>
          </div>
        </div>
      )}

    </div>
  )
}
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { History, Download, Filter, Calendar, ChevronDown, ChevronUp } from 'lucide-react'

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
  data: SensorData[]
  sensorData: SensorData
}

export default function DataHistory({ data, sensorData }: Props) {
  const [filter, setFilter] = useState<'all' | 'normal' | 'precaucion' | 'peligro'>('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const [itemsToShow, setItemsToShow] = useState(10)

  // Filtrar datos
  const filteredData = data.filter(item => {
    if (filter === 'all') return true
    return item.nivel === filter
  })

  // Datos para mostrar
  const displayData = isExpanded ? 
    filteredData.slice(0, itemsToShow) : 
    filteredData.slice(0, 5)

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
      month: '2-digit',
      year: 'numeric'
    })
  }

  const getLevelColor = (nivel: string) => {
    switch (nivel) {
      case 'peligro': return 'text-red-400 bg-red-500/20'
      case 'precaucion': return 'text-yellow-400 bg-yellow-500/20'
      default: return 'text-green-400 bg-green-500/20'
    }
  }

  const getLevelIcon = (nivel: string) => {
    switch (nivel) {
      case 'peligro': return '🚨'
      case 'precaucion': return '⚠️'
      default: return '✅'
    }
  }

  const getFilterCount = (filterType: typeof filter) => {
    if (filterType === 'all') return data.length
    return data.filter(item => item.nivel === filterType).length
  }

  const exportToCSV = () => {
    if (filteredData.length === 0) return

    const headers = ['Fecha', 'Hora', 'Valor Actual', 'Valor Base', 'Diferencia', 'Nivel', 'Datos Raw']
    const csvData = filteredData.map(item => [
      formatDate(item.timestamp),
      formatTime(item.timestamp),
      item.valorActual,
      item.valorBase || 'N/A',
      item.diferencia,
      item.nivel.toUpperCase(),
      item.ultimaLectura || 'N/A'
    ])

    const csvContent = [headers, ...csvData]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `sensor_data_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  // Estadísticas rápidas
  const stats = {
    total: data.length,
    promedio: data.length > 0 ? Math.round(data.reduce((sum, item) => sum + item.valorActual, 0) / data.length) : 0,
    maximo: data.length > 0 ? Math.max(...data.map(item => item.valorActual)) : 0,
    minimo: data.length > 0 ? Math.min(...data.map(item => item.valorActual)) : 0,
    alertas: data.filter(item => item.nivel !== 'normal').length
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-primary-300/30 rounded-xl p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-semibold text-white">Historial de Datos</h2>
        </div>
        
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportToCSV}
            disabled={filteredData.length === 0}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Exportar</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-3 py-2 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span className="text-sm">{isExpanded ? 'Contraer' : 'Expandir'}</span>
          </motion.button>
        </div>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Total</div>
          <div className="text-lg font-bold text-white">{stats.total}</div>
        </div>
        
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Promedio</div>
          <div className="text-lg font-bold text-blue-300">{stats.promedio}</div>
        </div>
        
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Máximo</div>
          <div className="text-lg font-bold text-orange-300">{stats.maximo}</div>
        </div>
        
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Mínimo</div>
          <div className="text-lg font-bold text-cyan-300">{stats.minimo}</div>
        </div>
        
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 mb-1">Alertas</div>
          <div className="text-lg font-bold text-red-300">{stats.alertas}</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-3 mb-6">
        <Filter className="w-4 h-4 text-slate-400" />
        <span className="text-sm text-slate-400">Filtrar por:</span>
        
        <div className="flex gap-2">
          {[
            { key: 'all' as const, label: 'Todos', count: getFilterCount('all') },
            { key: 'normal' as const, label: 'Normal', count: getFilterCount('normal') },
            { key: 'precaucion' as const, label: 'Precaución', count: getFilterCount('precaucion') },
            { key: 'peligro' as const, label: 'Peligro', count: getFilterCount('peligro') }
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Tabla de datos */}
      <div className="overflow-hidden rounded-lg border border-slate-600">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left p-3 text-slate-300 font-medium">Tiempo</th>
                <th className="text-left p-3 text-slate-300 font-medium">Valor</th>
                <th className="text-left p-3 text-slate-300 font-medium">Base</th>
                <th className="text-left p-3 text-slate-300 font-medium">Diff</th>
                <th className="text-left p-3 text-slate-300 font-medium">Estado</th>
                {isExpanded && (
                  <th className="text-left p-3 text-slate-300 font-medium">Datos Raw</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-600">
              {displayData.length === 0 ? (
                <tr>
                  <td colSpan={isExpanded ? 6 : 5} className="p-8 text-center text-slate-400">
                    <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No hay datos para mostrar</p>
                    <p className="text-xs">Conecta el Arduino para empezar a registrar</p>
                  </td>
                </tr>
              ) : (
                displayData.map((item, index) => (
                  <motion.tr
                    key={`${item.timestamp.getTime()}-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className="hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="p-3 text-slate-300">
                      <div className="font-mono text-xs">{formatTime(item.timestamp)}</div>
                      <div className="text-xs text-slate-500">{formatDate(item.timestamp)}</div>
                    </td>
                    
                    <td className="p-3">
                      <div className="font-mono text-white font-semibold">
                        {item.valorActual}
                      </div>
                    </td>
                    
                    <td className="p-3">
                      <div className="font-mono text-blue-300">
                        {item.valorBase ?? '---'}
                      </div>
                    </td>
                    
                    <td className="p-3">
                      <div className={`font-mono font-semibold ${
                        item.diferencia >= 60 ? 'text-red-400' :
                        item.diferencia >= 15 ? 'text-yellow-400' :
                        'text-green-400'
                      }`}>
                        {item.diferencia > 0 ? '+' : ''}{item.diferencia}
                      </div>
                    </td>
                    
                    <td className="p-3">
                      <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(item.nivel)}`}>
                        <span>{getLevelIcon(item.nivel)}</span>
                        {item.nivel.toUpperCase()}
                      </div>
                    </td>
                    
                    {isExpanded && (
                      <td className="p-3">
                        <div className="text-xs text-slate-400 font-mono max-w-xs truncate">
                          {item.ultimaLectura || 'N/A'}
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Controles de paginación */}
      {isExpanded && filteredData.length > itemsToShow && (
        <div className="flex items-center justify-center mt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setItemsToShow(prev => Math.min(prev + 20, filteredData.length))}
            className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors"
          >
            Cargar más ({Math.min(20, filteredData.length - itemsToShow)} restantes)
          </motion.button>
        </div>
      )}

      {/* Footer con información */}
      <div className="mt-4 pt-4 border-t border-slate-600">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Mostrando {displayData.length} de {filteredData.length} registros
          </span>
          <span>
            Actualización automática cada lectura
          </span>
        </div>
      </div>

    </div>
  )
}
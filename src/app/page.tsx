'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import GasSensorDashboard from '@/components/GasSensorDashboard'
import BinaryMatrix from '@/components/BinaryMatrix'

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-50 overflow-hidden relative">
      {/* Binary Matrix Background - Mantenemos el fondo original */}
      <BinaryMatrix />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <GasSensorDashboard />
      </div>
    </main>
  )
}
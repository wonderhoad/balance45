'use client'

import { motion } from 'framer-motion'

interface HormoneCardProps {
  hormone: {
    key: string
    name: string
    icon: string
    color: string
    description: string
    functions: string[]
    normal: string
    low: string
    high: string
  }
  index: number
  isSelected: boolean
  onSelect: () => void
}

export default function HormoneCard({ hormone, index, isSelected, onSelect }: HormoneCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onSelect}
      className={`bg-gradient-to-br ${hormone.color} rounded-3xl p-8 shadow-soft cursor-pointer hover:shadow-soft transition-all ${
        isSelected ? 'ring-4 ring-coral' : ''
      }`}
    >
      <div className="text-6xl mb-4 text-center">{hormone.icon}</div>
      <h2 className="text-3xl font-bold text-chocolate text-center mb-4">{hormone.name}</h2>
      
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 space-y-4"
        >
          <p className="text-chocolate/80 text-sm leading-relaxed">{hormone.description}</p>
          
          <div>
            <h3 className="font-bold text-chocolate mb-2">Функции:</h3>
            <ul className="list-disc list-inside text-chocolate/70 text-sm space-y-1">
              {hormone.functions.map((func, i) => (
                <li key={i}>{func}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white/50 rounded-2xl p-4">
            <h3 className="font-bold text-chocolate mb-2">Нормы:</h3>
            <div className="text-sm space-y-1">
              <p className="text-green-700">✓ Норма: {hormone.normal}</p>
              <p className="text-red-700">✗ Низкий: {hormone.low}</p>
              <p className="text-orange-700">⚠ Высокий: {hormone.high}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}


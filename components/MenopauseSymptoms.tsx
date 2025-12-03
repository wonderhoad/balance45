'use client'

import { motion } from 'framer-motion'
import { symptoms } from '@/data/content'

export default function MenopauseSymptoms() {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-8">Симптомы менопаузы</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {symptoms.map((symptom, index) => (
          <motion.div
            key={symptom.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-cream to-peach p-6 rounded-2xl shadow-gentle cursor-pointer"
          >
            <div className="text-4xl mb-3">{symptom.emoji}</div>
            <h3 className="text-xl font-bold text-chocolate mb-2">{symptom.name}</h3>
            <p className="text-chocolate/70 text-sm">{symptom.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


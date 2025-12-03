'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { symptoms, therapyTypes } from '@/data/content'

export default function TherapySimulator() {
  const { t } = useTranslation()
  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>([])
  const [recommendation, setRecommendation] = useState<string | null>(null)

  const handleSymptomToggle = (id: number) => {
    if (selectedSymptoms.includes(id)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== id))
    } else if (selectedSymptoms.length < 3) {
      setSelectedSymptoms([...selectedSymptoms, id])
    }
  }

  const getRecommendation = () => {
    if (selectedSymptoms.length !== 3) return

    const symptomKeys = selectedSymptoms.map(id => {
      const symptom = symptoms.find(s => s.id === id)
      if (!symptom) return null
      if (symptom.name.includes('Приливы')) return 'hotFlashes'
      if (symptom.name.includes('настроение')) return 'mood'
      if (symptom.name.includes('сон')) return 'sleep'
      if (symptom.name.includes('вес')) return 'weight'
      if (symptom.name.includes('память')) return 'memory'
      if (symptom.name.includes('суставы')) return 'joints'
      return 'hotFlashes'
    }).filter(Boolean) as string[]

    const recommendations = new Set<string>()
    symptomKeys.forEach(key => {
      const therapies = therapyTypes[key as keyof typeof therapyTypes] || []
      therapies.forEach(t => recommendations.add(t))
    })

    if (recommendations.size > 0) {
      setRecommendation(Array.from(recommendations).join(', '))
    } else {
      setRecommendation('Рекомендуется консультация с врачом для индивидуального подбора терапии')
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">{t('therapy.simulator.title')}</h2>
      <p className="text-chocolate/70 mb-6">{t('therapy.simulator.select')}</p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {symptoms.map((symptom) => (
          <motion.button
            key={symptom.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSymptomToggle(symptom.id)}
            className={`p-4 rounded-2xl transition-all ${
              selectedSymptoms.includes(symptom.id)
                ? 'bg-coral text-white shadow-soft'
                : 'bg-gradient-to-br from-peach to-cream text-chocolate hover:shadow-gentle'
            }`}
          >
            <div className="text-3xl mb-2">{symptom.emoji}</div>
            <div className="text-sm font-medium">{symptom.name}</div>
          </motion.button>
        ))}
      </div>

      <div className="mb-4">
        <p className="text-chocolate/70">
          Выбрано: {selectedSymptoms.length} / 3
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={getRecommendation}
        disabled={selectedSymptoms.length !== 3}
        className={`w-full py-4 rounded-full font-semibold text-lg transition-all ${
          selectedSymptoms.length === 3
            ? 'bg-coral text-white shadow-soft hover:bg-opacity-90'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Получить рекомендацию
      </motion.button>

      {recommendation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-gradient-to-r from-peach to-cream p-6 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-chocolate mb-2">{t('therapy.simulator.result')}</h3>
          <p className="text-chocolate/80">{recommendation}</p>
        </motion.div>
      )}
    </div>
  )
}


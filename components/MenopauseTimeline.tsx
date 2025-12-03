'use client'

import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const stages = [
  { key: 'pre', age: '40-45', color: 'bg-peach' },
  { key: 'peri', age: '45-50', color: 'bg-coral' },
  { key: 'menopause', age: '50-55', color: 'bg-chocolate' },
  { key: 'post', age: '55+', color: 'bg-sand' },
]

export default function MenopauseTimeline() {
  const { t } = useTranslation()

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-8">Этапы менопаузы</h2>
      <div className="relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-peach via-coral to-sand transform -translate-y-1/2" />
        <div className="relative flex justify-between">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className={`${stage.color} w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 shadow-gentle hover:scale-110 transition-transform`}>
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-chocolate mb-2">
                {t(`menopause.timeline.${stage.key}`)}
              </h3>
              <p className="text-chocolate/70">{stage.age}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


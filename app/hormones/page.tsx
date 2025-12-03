'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import HormoneCard from '@/components/HormoneCard'

const hormones = [
  {
    key: 'estrogen',
    name: 'Эстроген',
    icon: '🌸',
    color: 'from-coral to-peach',
    description: 'Эстроген — главный женский гормон, который вырабатывается в яичниках. Он отвечает за развитие женских половых признаков, регулирует менструальный цикл, поддерживает плотность костей, влияет на состояние кожи и волос, а также на настроение и когнитивные функции.',
    functions: [
      'Регулирует менструальный цикл',
      'Поддерживает плотность костей',
      'Влияет на состояние кожи',
      'Регулирует настроение',
      'Защищает сердечно-сосудистую систему',
    ],
    normal: '30-400 пг/мл',
    low: '< 30 пг/мл',
    high: '> 400 пг/мл',
  },
  {
    key: 'progesterone',
    name: 'Прогестерон',
    icon: '💊',
    color: 'from-peach to-cream',
    description: 'Прогестерон вырабатывается в яичниках и надпочечниках. Он играет ключевую роль в подготовке матки к беременности, регулирует менструальный цикл, влияет на настроение и сон.',
    functions: [
      'Поддерживает беременность',
      'Регулирует менструальный цикл',
      'Влияет на качество сна',
      'Балансирует действие эстрогена',
      'Поддерживает здоровье груди',
    ],
    normal: '0.1-25 нг/мл',
    low: '< 0.1 нг/мл',
    high: '> 25 нг/мл',
  },
  {
    key: 'testosterone',
    name: 'Тестостерон',
    icon: '⚡',
    color: 'from-sand to-peach',
    description: 'Тестостерон у женщин вырабатывается в яичниках и надпочечниках в небольших количествах. Он влияет на энергию, либидо, мышечную массу и общее самочувствие.',
    functions: [
      'Поддерживает энергию',
      'Влияет на либидо',
      'Поддерживает мышечную массу',
      'Влияет на настроение',
      'Поддерживает плотность костей',
    ],
    normal: '15-70 нг/дл',
    low: '< 15 нг/дл',
    high: '> 70 нг/дл',
  },
]

export default function HormonesPage() {
  const { t } = useTranslation()
  const [selectedHormone, setSelectedHormone] = useState<number | null>(null)

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('hormones.title')}
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {hormones.map((hormone, index) => (
            <HormoneCard
              key={hormone.key}
              hormone={hormone}
              index={index}
              isSelected={selectedHormone === index}
              onSelect={() => setSelectedHormone(selectedHormone === index ? null : index)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}


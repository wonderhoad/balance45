'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import TherapySimulator from '@/components/TherapySimulator'
import { symptoms } from '@/data/content'

export default function TherapyPage() {
  const { t } = useTranslation()

  const therapyTypes = [
    {
      name: 'Эстрогеновая терапия',
      description: 'Применяется для женщин, у которых удалена матка. Помогает справиться с приливами, сухостью влагалища, защищает кости.',
      pros: ['Эффективна при приливах', 'Защищает кости', 'Улучшает состояние кожи'],
      cons: ['Повышает риск тромбозов', 'Может вызывать головные боли'],
      contraindications: ['Рак груди в анамнезе', 'Тромбозы', 'Заболевания печени'],
    },
    {
      name: 'Комбинированная терапия',
      description: 'Сочетание эстрогена и прогестерона. Применяется для женщин с сохранённой маткой.',
      pros: ['Защищает от рака эндометрия', 'Эффективна при всех симптомах', 'Улучшает настроение'],
      cons: ['Может вызывать кровянистые выделения', 'Повышает риск рака груди при длительном применении'],
      contraindications: ['Рак груди', 'Тромбозы', 'Сердечно-сосудистые заболевания'],
    },
    {
      name: 'Натуральные аналоги',
      description: 'Фитоэстрогены и другие натуральные средства. Подходят при лёгких симптомах.',
      pros: ['Меньше побочных эффектов', 'Натуральное происхождение', 'Доступность'],
      cons: ['Менее эффективны', 'Могут взаимодействовать с лекарствами'],
      contraindications: ['Аллергия на компоненты'],
    },
  ]

  const forms = [
    { name: 'Пластыри', description: 'Трансдермальное применение, постоянный уровень гормонов' },
    { name: 'Кремы', description: 'Местное применение, для сухости влагалища' },
    { name: 'Таблетки', description: 'Пероральный приём, удобство применения' },
    { name: 'Гели', description: 'Трансдермальное применение, быстрое впитывание' },
  ]

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('therapy.title')}
        </motion.h1>

        <div className="max-w-6xl mx-auto space-y-12">
          {/* Therapy Types */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {therapyTypes.map((therapy, index) => (
              <motion.div
                key={therapy.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft"
              >
                <h2 className="text-2xl font-bold text-chocolate mb-4">{therapy.name}</h2>
                <p className="text-chocolate/70 mb-4">{therapy.description}</p>
                
                <div className="mb-4">
                  <h3 className="font-bold text-green-700 mb-2">Плюсы:</h3>
                  <ul className="list-disc list-inside text-sm text-chocolate/70 space-y-1">
                    {therapy.pros.map((pro, i) => (
                      <li key={i}>{pro}</li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h3 className="font-bold text-orange-700 mb-2">Минусы:</h3>
                  <ul className="list-disc list-inside text-sm text-chocolate/70 space-y-1">
                    {therapy.cons.map((con, i) => (
                      <li key={i}>{con}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-red-700 mb-2">Противопоказания:</h3>
                  <ul className="list-disc list-inside text-sm text-chocolate/70 space-y-1">
                    {therapy.contraindications.map((contra, i) => (
                      <li key={i}>{contra}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Forms Table */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
            <h2 className="text-3xl font-bold text-chocolate mb-6">Формы терапии</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {forms.map((form, index) => (
                <motion.div
                  key={form.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-peach to-cream p-6 rounded-2xl"
                >
                  <h3 className="text-xl font-bold text-chocolate mb-2">{form.name}</h3>
                  <p className="text-chocolate/70">{form.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Simulator */}
          <TherapySimulator />
        </div>
      </section>
    </div>
  )
}


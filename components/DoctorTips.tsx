'use client'

import { motion } from 'framer-motion'

const tips = [
  {
    icon: '🥗',
    title: 'Сбалансированное питание',
    text: 'Включите в рацион продукты, богатые кальцием (молочные продукты, зелёные овощи), омега-3 (рыба, орехи), и фитоэстрогенами (соя, бобовые).',
  },
  {
    icon: '💧',
    title: 'Достаточное питьё',
    text: 'Пейте не менее 1.5-2 литров воды в день. Это поможет справиться с приливами и поддержать здоровье кожи.',
  },
  {
    icon: '🏃',
    title: 'Регулярные упражнения',
    text: 'Физическая активность укрепляет кости, улучшает настроение и помогает контролировать вес. Рекомендуется 150 минут в неделю.',
  },
  {
    icon: '😴',
    title: 'Качественный сон',
    text: 'Соблюдайте режим сна, создайте комфортную обстановку в спальне, избегайте кофеина и экранов перед сном.',
  },
  {
    icon: '🧘',
    title: 'Управление стрессом',
    text: 'Практикуйте техники релаксации: медитацию, йогу, дыхательные упражнения. Это поможет справиться с перепадами настроения.',
  },
  {
    icon: '☀️',
    title: 'Витамин D',
    text: 'Убедитесь, что получаете достаточно витамина D через солнце, продукты или добавки. Это важно для здоровья костей.',
  },
]

export default function DoctorTips() {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">Советы врача</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-peach to-cream p-6 rounded-2xl shadow-gentle"
          >
            <div className="text-5xl mb-4">{tip.icon}</div>
            <h3 className="text-xl font-bold text-chocolate mb-3">{tip.title}</h3>
            <p className="text-chocolate/70 text-sm leading-relaxed">{tip.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


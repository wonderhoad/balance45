'use client'

import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const values = [
  { key: 'science', icon: '🔬' },
  { key: 'support', icon: '💝' },
  { key: 'games', icon: '🎮' },
  { key: 'personal', icon: '✨' },
]

export default function Values() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center text-chocolate mb-12"
        >
          {t('home.values.title')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-cream to-peach p-8 rounded-3xl shadow-gentle hover:shadow-soft transition-all hover:scale-105"
            >
              <div className="text-5xl mb-4 text-center">{value.icon}</div>
              <h3 className="text-2xl font-bold text-chocolate mb-3 text-center">
                {t(`home.values.${value.key}.title`)}
              </h3>
              <p className="text-chocolate/70 text-center">
                {t(`home.values.${value.key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


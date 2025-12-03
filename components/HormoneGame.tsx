'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { hormoneFacts } from '@/data/content'

const hormoneIcons = ['🌸', '💊', '⚡', '🔬', '💝', '✨']

export default function HormoneGame() {
  const { t } = useTranslation()
  const [hormones, setHormones] = useState<Array<{ id: number; x: number; y: number; icon: string }>>([])
  const [score, setScore] = useState(0)
  const [showFact, setShowFact] = useState<string | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (hormones.length < 6) {
        setHormones((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            x: Math.random() * 80 + 10,
            y: Math.random() * 60 + 20,
            icon: hormoneIcons[Math.floor(Math.random() * hormoneIcons.length)],
          },
        ])
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [hormones.length])

  const handleClick = (id: number) => {
    setHormones((prev) => prev.filter((h) => h.id !== id))
    setScore((prev) => prev + 1)
    const fact = hormoneFacts[Math.floor(Math.random() * hormoneFacts.length)]
    setShowFact(fact)
    setTimeout(() => setShowFact(null), 3000)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-cream">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center text-chocolate mb-4"
        >
          {t('home.game.title')}
        </motion.h2>
        <p className="text-center text-chocolate/70 mb-8">
          {t('home.game.desc')}
        </p>

        <div className="relative bg-gradient-to-br from-peach to-cream rounded-3xl p-8 min-h-[400px] shadow-soft overflow-hidden">
          <div className="absolute top-4 right-4 bg-white/80 px-4 py-2 rounded-full text-chocolate font-semibold">
            Счёт: {score}
          </div>

          <AnimatePresence>
            {hormones.map((hormone) => (
              <motion.button
                key={hormone.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: `${hormone.x}%`,
                  y: `${hormone.y}%`,
                }}
                exit={{ opacity: 0, scale: 0 }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleClick(hormone.id)}
                className="absolute text-5xl cursor-pointer hover:animate-bounce"
              >
                {hormone.icon}
              </motion.button>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {showFact && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-6 py-4 rounded-2xl shadow-soft max-w-md"
              >
                <p className="text-chocolate text-center font-medium">{showFact}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}


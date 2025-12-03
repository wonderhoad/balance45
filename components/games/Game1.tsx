'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'

const correctOrder = ['hypothalamus', 'pituitary', 'ovaries']
const elements = [
  { id: 'hypothalamus', name: 'Гипоталамус', emoji: '🧠', description: 'Регулирует выработку гормонов' },
  { id: 'pituitary', name: 'Гипофиз', emoji: '⚡', description: 'Вырабатывает стимулирующие гормоны' },
  { id: 'ovaries', name: 'Яичники', emoji: '🌸', description: 'Вырабатывают эстроген и прогестерон' },
]

export default function Game1() {
  const { t } = useTranslation()
  const [selectedOrder, setSelectedOrder] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleSelect = (id: string) => {
    if (selectedOrder.includes(id)) {
      setSelectedOrder(selectedOrder.filter(item => item !== id))
    } else if (selectedOrder.length < 3) {
      setSelectedOrder([...selectedOrder, id])
    }
  }

  const checkAnswer = () => {
    const isCorrect = JSON.stringify(selectedOrder) === JSON.stringify(correctOrder)
    setShowResult(true)
    if (isCorrect) {
      setTimeout(() => {
        setSelectedOrder([])
        setShowResult(false)
      }, 3000)
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-4">{t('games.game1.title')}</h2>
      <p className="text-chocolate/70 mb-6">{t('games.game1.desc')}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {elements.map((element) => (
          <motion.button
            key={element.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(element.id)}
            className={`p-6 rounded-2xl transition-all ${
              selectedOrder.includes(element.id)
                ? 'bg-coral text-white shadow-soft'
                : 'bg-gradient-to-br from-peach to-cream text-chocolate hover:shadow-gentle'
            }`}
          >
            <div className="text-5xl mb-3">{element.emoji}</div>
            <h3 className="text-xl font-bold mb-2">{element.name}</h3>
            <p className="text-sm opacity-80">{element.description}</p>
            {selectedOrder.includes(element.id) && (
              <div className="mt-2 text-2xl">
                {selectedOrder.indexOf(element.id) + 1}
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="flex justify-center mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={checkAnswer}
          disabled={selectedOrder.length !== 3}
          className={`px-8 py-4 rounded-full font-semibold text-lg ${
            selectedOrder.length === 3
              ? 'bg-coral text-white shadow-soft hover:bg-opacity-90'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Проверить
        </motion.button>
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`text-center p-6 rounded-2xl ${
              JSON.stringify(selectedOrder) === JSON.stringify(correctOrder)
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {JSON.stringify(selectedOrder) === JSON.stringify(correctOrder) ? (
              <div>
                <div className="text-5xl mb-2">✅</div>
                <p className="text-xl font-bold mb-2">Правильно! Баланс восстановлен!</p>
                <p className="text-sm">Гипоталамус → Гипофиз → Яичники — правильный порядок гормональной регуляции.</p>
              </div>
            ) : (
              <div>
                <div className="text-5xl mb-2">❌</div>
                <p className="text-xl font-bold mb-2">Неверно</p>
                <p className="text-sm">Попробуйте ещё раз. Правильный порядок: Гипоталамус → Гипофиз → Яичники</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


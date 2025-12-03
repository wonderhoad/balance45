'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'

const emotions = [
  { id: 1, emoji: '😊', name: 'Радость', advice: 'Отлично! Продолжайте поддерживать позитивный настрой через общение и хобби.' },
  { id: 2, emoji: '😔', name: 'Грусть', advice: 'Грусть — это нормально. Попробуйте прогуляться, поговорить с близкими или заняться любимым делом.' },
  { id: 3, emoji: '😰', name: 'Тревога', advice: 'При тревоге помогают дыхательные упражнения, медитация и физическая активность.' },
  { id: 4, emoji: '😡', name: 'Раздражение', advice: 'Раздражение может быть связано с гормональными изменениями. Попробуйте техники релаксации.' },
  { id: 5, emoji: '😴', name: 'Усталость', advice: 'Усталость требует отдыха. Убедитесь, что высыпаетесь и правильно питаетесь.' },
  { id: 6, emoji: '😌', name: 'Спокойствие', advice: 'Спокойствие — отличное состояние. Поддерживайте его через регулярный режим дня.' },
]

export default function Game2() {
  const { t } = useTranslation()
  const [selectedEmotions, setSelectedEmotions] = useState<number[]>([])
  const [showAdvice, setShowAdvice] = useState(false)

  const handleSelect = (id: number) => {
    if (selectedEmotions.includes(id)) {
      setSelectedEmotions(selectedEmotions.filter(e => e !== id))
    } else {
      setSelectedEmotions([...selectedEmotions, id])
    }
  }

  const getAdvice = () => {
    if (selectedEmotions.length > 0) {
      setShowAdvice(true)
    }
  }

  const getCombinedAdvice = () => {
    if (selectedEmotions.length === 0) return ''
    const advices = selectedEmotions.map(id => {
      const emotion = emotions.find(e => e.id === id)
      return emotion?.advice || ''
    })
    return advices.join(' ')
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-4">{t('games.game2.title')}</h2>
      <p className="text-chocolate/70 mb-6">{t('games.game2.desc')}</p>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-6">
        {emotions.map((emotion) => (
          <motion.button
            key={emotion.id}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSelect(emotion.id)}
            className={`p-4 rounded-2xl transition-all ${
              selectedEmotions.includes(emotion.id)
                ? 'bg-coral text-white shadow-soft'
                : 'bg-gradient-to-br from-peach to-cream text-chocolate hover:shadow-gentle'
            }`}
          >
            <div className="text-4xl mb-2">{emotion.emoji}</div>
            <div className="text-sm font-medium">{emotion.name}</div>
          </motion.button>
        ))}
      </div>

      <div className="flex justify-center mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={getAdvice}
          disabled={selectedEmotions.length === 0}
          className={`px-8 py-4 rounded-full font-semibold text-lg ${
            selectedEmotions.length > 0
              ? 'bg-coral text-white shadow-soft hover:bg-opacity-90'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Получить совет
        </motion.button>
      </div>

      <AnimatePresence>
        {showAdvice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-peach to-cream p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-chocolate mb-3">Ваш персональный совет:</h3>
            <p className="text-chocolate/80 leading-relaxed">{getCombinedAdvice()}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


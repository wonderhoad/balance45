'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function BreathingExercise() {
  const { t } = useTranslation()
  const [isActive, setIsActive] = useState(false)
  const [scale, setScale] = useState(1)
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')

  useEffect(() => {
    if (!isActive) return

    const cycle = () => {
      // Inhale (4 seconds)
      setPhase('inhale')
      setScale(1.5)
      setTimeout(() => {
        // Hold (4 seconds)
        setPhase('hold')
        setTimeout(() => {
          // Exhale (4 seconds)
          setPhase('exhale')
          setScale(1)
          setTimeout(() => {
            if (isActive) cycle()
          }, 4000)
        }, 4000)
      }, 4000)
    }

    cycle()
  }, [isActive])

  const instructions = {
    inhale: 'Вдохните медленно через нос',
    hold: 'Задержите дыхание',
    exhale: 'Выдохните медленно через рот',
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">{t('nutrition.breathing')}</h2>
      
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ scale }}
          transition={{ duration: 4, ease: 'easeInOut' }}
          className="w-64 h-64 bg-gradient-to-br from-coral to-peach rounded-full flex items-center justify-center shadow-soft mb-8"
        >
          <div className="text-6xl">🌬️</div>
        </motion.div>

        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-chocolate mb-2">
            {isActive ? instructions[phase] : 'Нажмите кнопку, чтобы начать'}
          </p>
          {isActive && (
            <p className="text-chocolate/70">
              {phase === 'inhale' && '4 секунды'}
              {phase === 'hold' && '4 секунды'}
              {phase === 'exhale' && '4 секунды'}
            </p>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsActive(!isActive)}
          className={`px-8 py-4 rounded-full font-semibold text-lg ${
            isActive
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-coral text-white hover:bg-opacity-90'
          } shadow-soft`}
        >
          {isActive ? 'Остановить' : 'Начать упражнение'}
        </motion.button>

        <p className="text-chocolate/70 text-sm mt-6 max-w-md text-center">
          Дыхательные упражнения помогают снизить стресс, улучшить сон и справиться с приливами жара.
          Рекомендуется выполнять 5-10 циклов.
        </p>
      </div>
    </div>
  )
}


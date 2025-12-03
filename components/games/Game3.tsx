'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '@/data/content'

export default function Game3() {
  const { t } = useTranslation()
  const [timeLeft, setTimeLeft] = useState(30)
  const [currentProduct, setCurrentProduct] = useState<typeof products[0] | null>(null)
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [showTips, setShowTips] = useState(false)

  const showNextProduct = () => {
    const randomProduct = products[Math.floor(Math.random() * products.length)]
    setCurrentProduct(randomProduct)
  }

  useEffect(() => {
    if (!gameOver && timeLeft > 0) {
      showNextProduct()
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true)
            setShowTips(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameOver])

  useEffect(() => {
    if (!gameOver && currentProduct) {
      showNextProduct()
    }
  }, [total, gameOver])

  const handleChoice = (isGood: boolean) => {
    if (currentProduct && currentProduct.good === isGood) {
      setScore(prev => prev + 1)
    }
    setTotal(prev => prev + 1)
    showNextProduct()
  }

  const restart = () => {
    setTimeLeft(30)
    setScore(0)
    setTotal(0)
    setGameOver(false)
    setShowTips(false)
    showNextProduct()
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-4">{t('games.game3.title')}</h2>
      <p className="text-chocolate/70 mb-6">{t('games.game3.desc')}</p>

      {!gameOver ? (
        <>
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-coral mb-2">{timeLeft}</div>
            <p className="text-chocolate/70">секунд осталось</p>
          </div>

          <AnimatePresence mode="wait">
            {currentProduct && (
              <motion.div
                key={currentProduct.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-gradient-to-br from-peach to-cream rounded-2xl p-8 mb-6 text-center"
              >
                <div className="text-6xl mb-4">{currentProduct.name}</div>
                <div className="flex justify-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleChoice(true)}
                    className="bg-green-500 text-white px-8 py-4 rounded-full font-semibold shadow-soft"
                  >
                    Полезно ✓
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleChoice(false)}
                    className="bg-red-500 text-white px-8 py-4 rounded-full font-semibold shadow-soft"
                  >
                    Не полезно ✗
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-center">
            <p className="text-chocolate/70">
              Счёт: {score} / {total}
            </p>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-3xl font-bold text-chocolate mb-4">Игра окончена!</h3>
          <p className="text-2xl text-coral mb-6">
            Правильных ответов: {score} из {total}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={restart}
            className="bg-coral text-white px-8 py-4 rounded-full font-semibold shadow-soft mb-6"
          >
            Играть снова
          </motion.button>

          {showTips && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-peach to-cream p-6 rounded-2xl text-left"
            >
              <h4 className="text-xl font-bold text-chocolate mb-3">Краткие советы:</h4>
              <ul className="space-y-2 text-chocolate/80">
                <li>• Включайте в рацион рыбу, овощи, орехи, сою</li>
                <li>• Ограничьте сахар, алкоголь, обработанные продукты</li>
                <li>• Пейте достаточно воды</li>
                <li>• Ешьте регулярно и сбалансированно</li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}


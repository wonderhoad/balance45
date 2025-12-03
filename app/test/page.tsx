'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { testQuestions } from '@/data/content'
import TestResult from '@/components/TestResult'

export default function TestPage() {
  const { t } = useTranslation()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  if (showResult) {
    return <TestResult answers={answers} />
  }

  const question = testQuestions[currentQuestion]
  const currentAnswer = answers[currentQuestion] ?? 5

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-chocolate text-center mb-8"
          >
            {t('test.title')}
          </motion.h1>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-chocolate/70 mb-2">
              <span>Вопрос {currentQuestion + 1} из {testQuestions.length}</span>
              <span>{Math.round(((currentQuestion + 1) / testQuestions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-peach rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / testQuestions.length) * 100}%` }}
                className="bg-coral h-3 rounded-full"
              />
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft mb-8"
          >
            <h2 className="text-2xl font-bold text-chocolate mb-8">
              {question.question}
            </h2>

            {/* Slider */}
            <div className="mb-8">
              <input
                type="range"
                min={question.min}
                max={question.max}
                value={currentAnswer}
                onChange={(e) => handleAnswer(Number(e.target.value))}
                className="w-full h-3 bg-peach rounded-lg appearance-none cursor-pointer accent-coral"
              />
              <div className="flex justify-between mt-2 text-sm text-chocolate/70">
                <span>{question.labels[0]}</span>
                <span className="text-2xl font-bold text-coral">{currentAnswer}</span>
                <span>{question.labels[1]}</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-between">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`px-6 py-3 rounded-full font-semibold ${
                currentQuestion === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-peach text-chocolate hover:bg-opacity-80'
              }`}
            >
              {t('test.prev')}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextQuestion}
              className="bg-coral text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 shadow-soft"
            >
              {currentQuestion === testQuestions.length - 1 ? 'Завершить' : t('test.next')}
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  )
}


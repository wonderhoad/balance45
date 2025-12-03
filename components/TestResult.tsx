'use client'

import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

interface TestResultProps {
  answers: number[]
}

export default function TestResult({ answers }: TestResultProps) {
  const { t } = useTranslation()

  const calculateScore = () => {
    const total = answers.reduce((sum, val) => sum + val, 0)
    const maxScore = answers.length * 10
    const percentage = Math.round((total / maxScore) * 100)
    return percentage
  }

  const score = calculateScore()
  
  let resultType: 'balanced' | 'mild' | 'severe'
  let resultText: string
  let recommendations: string[]

  if (score >= 70) {
    resultType = 'balanced'
    resultText = 'Ваш гормональный баланс в целом сохранён. Продолжайте вести здоровый образ жизни.'
    recommendations = [
      'Поддерживайте регулярную физическую активность',
      'Соблюдайте сбалансированное питание',
      'Регулярно проходите медицинские осмотры',
      'Управляйте стрессом через техники релаксации',
    ]
  } else if (score >= 40) {
    resultType = 'mild'
    resultText = 'Обнаружен лёгкий дисбаланс. Рекомендуется обратить внимание на образ жизни и при необходимости проконсультироваться с врачом.'
    recommendations = [
      'Рассмотрите возможность гормональной терапии',
      'Улучшите качество сна',
      'Включите в рацион продукты, богатые фитоэстрогенами',
      'Практикуйте техники управления стрессом',
      'Регулярно занимайтесь физическими упражнениями',
    ]
  } else {
    resultType = 'severe'
    resultText = 'Выраженный дисбаланс. Настоятельно рекомендуется обратиться к врачу для обсуждения вариантов лечения.'
    recommendations = [
      'Обязательно проконсультируйтесь с гинекологом-эндокринологом',
      'Рассмотрите гормональную терапию',
      'Ведите дневник симптомов',
      'Обратитесь за психологической поддержкой при необходимости',
      'Соблюдайте режим дня и здоровое питание',
    ]
  }

  const chartData = {
    labels: ['Баланс', 'Дисбаланс'],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: [
          score >= 70 ? '#4CAF50' : score >= 40 ? '#FF9800' : '#F44336',
          '#E0E0E0',
        ],
        borderWidth: 0,
      },
    ],
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft"
          >
            <h1 className="text-4xl font-bold text-chocolate text-center mb-8">
              Результаты теста
            </h1>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
              <div className="w-64 h-64">
                <Doughnut data={chartData} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
              <div className="text-center md:text-left">
                <div className="text-6xl font-bold text-coral mb-2">{score}%</div>
                <h2 className="text-2xl font-bold text-chocolate mb-4">
                  {t(`test.result.${resultType}`)}
                </h2>
                <p className="text-chocolate/80 max-w-md">{resultText}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-peach to-cream rounded-2xl p-6 mb-8">
              <h3 className="text-2xl font-bold text-chocolate mb-4">Рекомендации:</h3>
              <ul className="space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start text-chocolate/80">
                    <span className="text-coral mr-2">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center gap-4">
              <Link
                href="/"
                className="bg-peach text-chocolate px-6 py-3 rounded-full font-semibold hover:bg-opacity-80 transition-all"
              >
                На главную
              </Link>
              <Link
                href="/therapy"
                className="bg-coral text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-soft"
              >
                Узнать о терапии
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}


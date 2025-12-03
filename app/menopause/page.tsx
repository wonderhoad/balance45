'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import MenopauseTimeline from '@/components/MenopauseTimeline'
import MenopauseSymptoms from '@/components/MenopauseSymptoms'
import HormoneChart from '@/components/HormoneChart'
import MoodChart from '@/components/MoodChart'

export default function MenopausePage() {
  const { t } = useTranslation()

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <div className="pt-20 min-h-screen">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('menopause.title')}
        </motion.h1>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
            <h2 className="text-3xl font-bold text-chocolate mb-6">Что такое менопауза?</h2>
            <p className="text-chocolate/80 text-lg leading-relaxed mb-4">
              Менопауза — это естественный этап в жизни женщины, который наступает, когда яичники перестают вырабатывать яйцеклетки и уровень гормонов (эстрогена и прогестерона) значительно снижается. Официально менопауза диагностируется, когда у женщины не было менструаций в течение 12 месяцев подряд.
            </p>
            <p className="text-chocolate/80 text-lg leading-relaxed">
              Этот процесс обычно происходит в возрасте от 45 до 55 лет, но может начаться раньше или позже. Менопауза — это не болезнь, а естественный переход, который может сопровождаться различными симптомами, связанными с гормональными изменениями.
            </p>
          </div>

          <MenopauseTimeline />
          <MenopauseSymptoms />
          <HormoneChart />
          <MoodChart />
        </div>
      </section>
    </div>
  )
}


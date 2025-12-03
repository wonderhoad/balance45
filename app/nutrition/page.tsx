'use client'

import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import PlateConstructor from '@/components/PlateConstructor'
import WellnessCalendar from '@/components/WellnessCalendar'
import BreathingExercise from '@/components/BreathingExercise'
import DoctorTips from '@/components/DoctorTips'

export default function NutritionPage() {
  const { t } = useTranslation()

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('nutrition.title')}
        </motion.h1>

        <div className="max-w-6xl mx-auto space-y-12">
          <PlateConstructor />
          <WellnessCalendar />
          <BreathingExercise />
          <DoctorTips />
        </div>
      </section>
    </div>
  )
}


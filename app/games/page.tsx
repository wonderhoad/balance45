'use client'

import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Game1 from '@/components/games/Game1'
import Game2 from '@/components/games/Game2'
import Game3 from '@/components/games/Game3'

export default function GamesPage() {
  const { t } = useTranslation()

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('games.title')}
        </motion.h1>

        <div className="max-w-6xl mx-auto space-y-16">
          <Game1 />
          <Game2 />
          <Game3 />
        </div>
      </section>
    </div>
  )
}


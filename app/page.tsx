'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from '@/components/Hero'
import Values from '@/components/Values'
import HormoneGame from '@/components/HormoneGame'

export default function Home() {
  const { t } = useTranslation()

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  return (
    <div className="pt-20">
      <Hero />
      <Values />
      <HormoneGame />
    </div>
  )
}


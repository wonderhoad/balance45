'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { myths } from '@/data/content'

const faqItems = [
  {
    question: 'Когда начинается менопауза?',
    answer: 'Менопауза обычно начинается в возрасте от 45 до 55 лет, средний возраст — 51 год. Однако у каждой женщины это индивидуально, и менопауза может начаться раньше или позже.',
  },
  {
    question: 'Как долго длятся симптомы менопаузы?',
    answer: 'Симптомы менопаузы могут длиться от нескольких месяцев до нескольких лет. Приливы жара обычно проходят через 2-5 лет, но у некоторых женщин могут продолжаться дольше.',
  },
  {
    question: 'Нужна ли гормональная терапия всем женщинам?',
    answer: 'Нет, гормональная терапия не нужна всем. Она рекомендуется при выраженных симптомах, которые мешают повседневной жизни. Решение принимается индивидуально с врачом.',
  },
  {
    question: 'Безопасна ли гормональная терапия?',
    answer: 'При правильном применении под контролем врача современная гормональная терапия безопасна и эффективна. Важно регулярно проходить обследования и следовать рекомендациям врача.',
  },
  {
    question: 'Можно ли забеременеть во время менопаузы?',
    answer: 'В перименопаузе беременность возможна, поэтому контрацепция необходима до полного прекращения менструаций в течение 12 месяцев.',
  },
  {
    question: 'Как справиться с приливами жара?',
    answer: 'Помогают: избегание триггеров (острая еда, алкоголь, стресс), ношение одежды из натуральных тканей, техники дыхания, поддержание прохладной температуры в помещении. При выраженных приливах — гормональная терапия.',
  },
  {
    question: 'Влияет ли менопауза на вес?',
    answer: 'Гормональные изменения могут способствовать набору веса, особенно в области живота. Важны сбалансированное питание и регулярная физическая активность.',
  },
  {
    question: 'Что делать при проблемах со сном?',
    answer: 'Установите режим сна, создайте комфортную обстановку в спальне, избегайте кофеина вечером, практикуйте техники релаксации. При необходимости обсудите с врачом возможность гормональной терапии.',
  },
]

export default function FAQPage() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const flipCard = (index: number) => {
    const newFlipped = new Set(flippedCards)
    if (newFlipped.has(index)) {
      newFlipped.delete(index)
    } else {
      newFlipped.add(index)
    }
    setFlippedCards(newFlipped)
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-chocolate text-center mb-12"
        >
          {t('faq.title')}
        </motion.h1>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* FAQ Accordion */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
            <h2 className="text-3xl font-bold text-chocolate mb-6">Часто задаваемые вопросы</h2>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <div key={index} className="border-b border-peach last:border-0 pb-4 last:pb-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left flex justify-between items-center py-2"
                  >
                    <span className="text-lg font-semibold text-chocolate">{item.question}</span>
                    <span className="text-coral text-2xl">
                      {openIndex === index ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-chocolate/70 mt-2 pl-4">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Myths */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
            <h2 className="text-3xl font-bold text-chocolate mb-6">{t('faq.myths')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myths.map((myth, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="relative h-64 perspective-1000"
                  onClick={() => flipCard(index)}
                >
                  <motion.div
                    animate={{ rotateY: flippedCards.has(index) ? 180 : 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-full preserve-3d"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front */}
                    <div
                      className={`absolute w-full h-full backface-hidden rounded-2xl p-6 flex flex-col justify-center ${
                        flippedCards.has(index) ? 'hidden' : 'block'
                      }`}
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-2xl p-6 h-full flex flex-col justify-center">
                        <div className="text-4xl mb-4 text-center">❌</div>
                        <h3 className="text-xl font-bold text-chocolate mb-2 text-center">Миф</h3>
                        <p className="text-chocolate/80 text-center">{myth.myth}</p>
                      </div>
                    </div>

                    {/* Back */}
                    <div
                      className={`absolute w-full h-full backface-hidden rounded-2xl p-6 flex flex-col justify-center ${
                        flippedCards.has(index) ? 'block' : 'hidden'
                      }`}
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 h-full flex flex-col justify-center">
                        <div className="text-4xl mb-4 text-center">✅</div>
                        <h3 className="text-xl font-bold text-chocolate mb-2 text-center">Факт</h3>
                        <p className="text-chocolate/80 text-center">{myth.fact}</p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


'use client'

import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { chatResponses } from '@/data/content'

export default function ChatPage() {
  const { t } = useTranslation()
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: 'Привет! Я Аида, ваш помощник по гормональному балансу. Задайте мне вопрос о менопаузе, гормонах, симптомах или образе жизни.', isUser: false },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('приливы') || lowerMessage.includes('прилив')) {
      return chatResponses['приливы']
    }
    if (lowerMessage.includes('сон') || lowerMessage.includes('спать') || lowerMessage.includes('бессонница')) {
      return chatResponses['сон']
    }
    if (lowerMessage.includes('стресс') || lowerMessage.includes('нервы') || lowerMessage.includes('тревога')) {
      return chatResponses['стресс']
    }
    if (lowerMessage.includes('гормон') || lowerMessage.includes('эстроген') || lowerMessage.includes('прогестерон')) {
      return chatResponses['гормоны']
    }
    if (lowerMessage.includes('настроение') || lowerMessage.includes('депрессия') || lowerMessage.includes('грусть')) {
      return chatResponses['настроение']
    }
    if (lowerMessage.includes('питание') || lowerMessage.includes('диета') || lowerMessage.includes('еда')) {
      return chatResponses['диета']
    }
    if (lowerMessage.includes('упражнения') || lowerMessage.includes('спорт') || lowerMessage.includes('физическая')) {
      return chatResponses['упражнения']
    }
    
    return 'Спасибо за ваш вопрос! Я могу помочь с вопросами о приливах, сне, стрессе, гормонах, настроении, питании и упражнениях. Задайте более конкретный вопрос, и я дам вам полезный совет.'
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages([...messages, { text: userMessage, isUser: true }])
    setInput('')

    setTimeout(() => {
      const response = getResponse(userMessage)
      setMessages(prev => [...prev, { text: response, isUser: false }])
    }, 500)
  }

  const quickQuestions = [
    'Приливы жара',
    'Проблемы со сном',
    'Стресс и тревога',
    'Гормоны',
    'Настроение',
    'Питание',
  ]

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-cream">
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-chocolate text-center mb-8"
          >
            {t('chat.title')}
          </motion.h1>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft overflow-hidden flex flex-col" style={{ height: '600px' }}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-4 ${
                        message.isUser
                          ? 'bg-coral text-white'
                          : 'bg-gradient-to-br from-peach to-cream text-chocolate'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-6 py-4 border-t border-peach">
              <p className="text-sm text-chocolate/70 mb-2">Быстрые вопросы:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setInput(question)
                      setTimeout(() => handleSend(), 100)
                    }}
                    className="bg-peach text-chocolate px-4 py-2 rounded-full text-sm hover:bg-opacity-80 transition-all"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-peach flex gap-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chat.placeholder')}
                className="flex-1 bg-cream border border-peach rounded-full px-4 py-3 text-chocolate focus:outline-none focus:ring-2 focus:ring-coral"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                className="bg-coral text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 shadow-soft"
              >
                {t('chat.send')}
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


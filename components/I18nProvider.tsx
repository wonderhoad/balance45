'use client'

import { useEffect, useState } from 'react'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import ruTranslations from '@/i18n/locales/ru.json'
import kzTranslations from '@/i18n/locales/kz.json'

// Initialize i18n only on client side
if (typeof window !== 'undefined' && !i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        ru: { translation: ruTranslations },
        kz: { translation: kzTranslations },
      },
      fallbackLng: 'ru',
      defaultNS: 'translation',
      interpolation: {
        escapeValue: false,
      },
    })
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem('language') || 'ru'
      i18n.changeLanguage(savedLang)
    }
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return <>{children}</>
}


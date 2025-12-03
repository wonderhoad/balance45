'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Header() {
  const { t, i18n } = useTranslation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const navItems = [
    { key: 'home', href: '/' },
    { key: 'menopause', href: '/menopause' },
    { key: 'hormones', href: '/hormones' },
    { key: 'therapy', href: '/therapy' },
    { key: 'test', href: '/test' },
    { key: 'nutrition', href: '/nutrition' },
    { key: 'games', href: '/games' },
    { key: 'faq', href: '/faq' },
    { key: 'chat', href: '/chat' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 shadow-soft backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-chocolate">
            Balance45+
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-chocolate hover:text-coral transition-colors font-medium"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <Link
              href="/test"
              className="bg-coral text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-gentle"
            >
              {t('nav.testButton')}
            </Link>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => changeLanguage('ru')}
              className={`px-3 py-1 rounded ${
                i18n.language === 'ru'
                  ? 'bg-coral text-white'
                  : 'text-chocolate hover:bg-peach'
              } transition-all`}
            >
              RU
            </button>
            <button
              onClick={() => changeLanguage('kz')}
              className={`px-3 py-1 rounded ${
                i18n.language === 'kz'
                  ? 'bg-coral text-white'
                  : 'text-chocolate hover:bg-peach'
              } transition-all`}
            >
              KZ
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-chocolate"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 space-y-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="block text-chocolate hover:text-coral transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}


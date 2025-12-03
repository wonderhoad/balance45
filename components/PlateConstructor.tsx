'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const foodItems = [
  { id: 1, name: 'Лосось', emoji: '🐟', tip: 'Богат омега-3, полезен для сердца и мозга' },
  { id: 2, name: 'Брокколи', emoji: '🥦', tip: 'Содержит кальций и антиоксиданты' },
  { id: 3, name: 'Йогурт', emoji: '🥛', tip: 'Источник кальция и пробиотиков' },
  { id: 4, name: 'Орехи', emoji: '🥜', tip: 'Содержат полезные жиры и магний' },
  { id: 5, name: 'Ягоды', emoji: '🫐', tip: 'Богаты антиоксидантами' },
  { id: 6, name: 'Овсянка', emoji: '🌾', tip: 'Содержит клетчатку и магний' },
]

export default function PlateConstructor() {
  const { t } = useTranslation()
  const [plateItems, setPlateItems] = useState<typeof foodItems>([])
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const handleDragStart = (e: React.DragEvent, item: typeof foodItems[0]) => {
    e.dataTransfer.setData('item', JSON.stringify(item))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const item = JSON.parse(e.dataTransfer.getData('item'))
    if (!plateItems.find(i => i.id === item.id)) {
      setPlateItems([...plateItems, item])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const removeItem = (id: number) => {
    setPlateItems(plateItems.filter(item => item.id !== id))
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">{t('nutrition.plate')}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Food Items */}
        <div>
          <h3 className="text-xl font-bold text-chocolate mb-4">Перетащите продукты на тарелку</h3>
          <div className="grid grid-cols-3 gap-4">
            {foodItems.map((item) => (
              <motion.div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                className="bg-gradient-to-br from-peach to-cream p-4 rounded-2xl text-center cursor-move shadow-gentle"
              >
                <div className="text-4xl mb-2">{item.emoji}</div>
                <div className="text-sm font-medium text-chocolate">{item.name}</div>
              </motion.div>
            ))}
          </div>
          {hoveredItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 bg-coral text-white p-4 rounded-2xl"
            >
              <p className="text-sm">
                {foodItems.find(i => i.name === hoveredItem)?.tip}
              </p>
            </motion.div>
          )}
        </div>

        {/* Plate */}
        <div>
          <h3 className="text-xl font-bold text-chocolate mb-4">Ваша тарелка</h3>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="bg-gradient-to-br from-cream to-peach rounded-full w-64 h-64 mx-auto flex items-center justify-center border-4 border-coral shadow-soft relative"
          >
            {plateItems.length === 0 ? (
              <p className="text-chocolate/50">Перетащите продукты сюда</p>
            ) : (
              <div className="grid grid-cols-2 gap-2 p-4">
                {plateItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative"
                  >
                    <div className="text-3xl">{item.emoji}</div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}


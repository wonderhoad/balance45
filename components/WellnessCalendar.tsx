'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const moods = [
  { emoji: '😊', value: 5, label: 'Отлично' },
  { emoji: '🙂', value: 4, label: 'Хорошо' },
  { emoji: '😐', value: 3, label: 'Нормально' },
  { emoji: '😔', value: 2, label: 'Плохо' },
  { emoji: '😢', value: 1, label: 'Очень плохо' },
]

export default function WellnessCalendar() {
  const { t } = useTranslation()
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [moodData, setMoodData] = useState<number[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('wellnessCalendar')
    if (saved) {
      setMoodData(JSON.parse(saved))
    } else {
      setMoodData(new Array(7).fill(3))
    }
  }, [])

  const saveMood = (value: number) => {
    const today = new Date().getDay()
    const newData = [...moodData]
    newData[today] = value
    setMoodData(newData)
    localStorage.setItem('wellnessCalendar', JSON.stringify(newData))
  }

  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
  const chartData = {
    labels: days,
    datasets: [
      {
        label: 'Настроение',
        data: moodData,
        borderColor: '#FF8F70',
        backgroundColor: 'rgba(255, 143, 112, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: {
          stepSize: 1,
        },
      },
    },
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">{t('nutrition.calendar')}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold text-chocolate mb-4">Выберите настроение сегодня</h3>
          <div className="grid grid-cols-5 gap-4 mb-6">
            {moods.map((mood) => (
              <motion.button
                key={mood.value}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedMood(mood.value)
                  saveMood(mood.value)
                }}
                className={`p-4 rounded-2xl transition-all ${
                  selectedMood === mood.value
                    ? 'bg-coral text-white shadow-soft'
                    : 'bg-gradient-to-br from-peach to-cream text-chocolate hover:shadow-gentle'
                }`}
              >
                <div className="text-4xl mb-2">{mood.emoji}</div>
                <div className="text-xs">{mood.label}</div>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-chocolate mb-4">График за неделю</h3>
          <div className="bg-white p-4 rounded-2xl">
            <Line data={chartData} options={options} />
          </div>
        </div>
      </div>
    </div>
  )
}


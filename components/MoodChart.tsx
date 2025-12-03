'use client'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTranslation } from 'react-i18next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function MoodChart() {
  const { t } = useTranslation()

  const data = {
    labels: ['Спокойствие', 'Энергия', 'Раздражительность', 'Тревога', 'Радость'],
    datasets: [
      {
        label: 'До менопаузы',
        data: [80, 85, 20, 15, 75],
        backgroundColor: 'rgba(255, 204, 181, 0.8)',
      },
      {
        label: 'Во время менопаузы',
        data: [50, 40, 60, 55, 45],
        backgroundColor: 'rgba(255, 143, 112, 0.8)',
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: t('menopause.mood.title'),
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">{t('menopause.mood.title')}</h2>
      <div className="bg-white p-4 rounded-2xl mb-4">
        <Bar data={data} options={options} />
      </div>
      <div className="bg-gradient-to-r from-peach to-cream p-6 rounded-2xl">
        <p className="text-chocolate/80 leading-relaxed">
          {t('menopause.mood.desc')} Важно понимать, что эти изменения временны и поддаются коррекции. 
          Регулярные физические упражнения, здоровое питание, достаточный сон и поддержка близких помогают 
          справиться с эмоциональными перепадами. При выраженных симптомах рекомендуется обратиться к врачу.
        </p>
      </div>
    </div>
  )
}


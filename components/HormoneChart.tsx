'use client'

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default function HormoneChart() {
  const data = {
    labels: ['40', '45', '50', '55', '60'],
    datasets: [
      {
        label: 'Уровень эстрогена',
        data: [100, 80, 40, 20, 15],
        borderColor: '#FF8F70',
        backgroundColor: 'rgba(255, 143, 112, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#FF8F70',
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Изменение уровня эстрогена с возрастом',
        font: {
          size: 18,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%'
          },
        },
      },
    },
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
      <h2 className="text-3xl font-bold text-chocolate mb-6">График падения эстрогенов</h2>
      <div className="bg-white p-4 rounded-2xl">
        <Line data={data} options={options} />
      </div>
      <p className="text-chocolate/70 mt-4 text-sm">
        Уровень эстрогена постепенно снижается в период перименопаузы и достигает минимальных значений после менопаузы.
      </p>
    </div>
  )
}


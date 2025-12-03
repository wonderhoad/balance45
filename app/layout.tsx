import './globals.css'
import Header from '@/components/Header'
import { I18nProvider } from '@/components/I18nProvider'

export const metadata = {
  title: 'Balance45+ — Гормональный баланс после 45',
  description: 'Научно-популярная платформа о гормональном балансе после 45',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>
        <I18nProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
        </I18nProvider>
      </body>
    </html>
  )
}


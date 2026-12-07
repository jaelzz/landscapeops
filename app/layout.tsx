import type { Metadata, Viewport } from 'next'
import { Noto_Sans_SC, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Noto_Sans_SC({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'LANDSPACE | 景观项目协作平台',
  description: '为景观设计团队打造的项目协作工作空间。',
}
export const viewport: Viewport = { themeColor: '#f6f7f5', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body></html>
}

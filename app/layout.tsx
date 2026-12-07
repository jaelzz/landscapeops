import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LANDSPACE | 景观项目协作平台',
  description: '为景观设计团队打造的项目协作工作空间。',
}
export const viewport: Viewport = { themeColor: '#f7f7f7', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" className="bg-background"><body className="font-sans antialiased">{children}</body></html>
}

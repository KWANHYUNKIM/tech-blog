import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '기술 블로그',
  description: '개발 경험과 기술 공유 블로그',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}

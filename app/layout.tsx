import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Tools Premium - Dành cho Developers Việt Nam',
  description: 'Truy cập không giới hạn vào hệ sinh thái AI tools hàng đầu - từ coding assistants đến creative tools. Giá dành riêng cho developers Việt Nam.',
  keywords: 'AI tools, ChatGPT, Cursor, Copilot, Gemini, Claude, developers Vietnam',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}

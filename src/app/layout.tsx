import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TranscriptForge',
  description: 'AI-powered meeting transcript processing and action item extraction',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">{children}</body>
    </html>
  )
}
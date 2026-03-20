import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VisualForge AI — Social & Visual Content Generator',
  description:
    'Generate stunning social media posts, carousels, infographics, posters, and explainer slides with AI. Powered by Gamma API.',
  keywords: ['AI design', 'social media generator', 'visual content', 'infographics', 'Gamma AI'],
  authors: [{ name: 'VisualForge AI' }],
  openGraph: {
    title: 'VisualForge AI',
    description: 'AI-powered visual content generator',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0f0f15] text-white antialiased">
        {children}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Bodoni_Moda, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { HeaderSpacer } from '@/components/header-spacer'
import './globals.css'

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Volume Étude | Concrete Craftsmanship for the Modern Home',
  description: 'An exploration of volume as a quiet language of balance. Discover sculptural concrete pieces, elegant vessels and handcrafted home decor.',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <HeaderSpacer />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Xebotic - The Robotics Hub',
  description:
    'The definitive platform for robotics professionals, hobbyists, and enthusiasts. Discover news, resources, community, and commerce for the robotics revolution.',
  keywords: [
    'robotics',
    'humanoid robots',
    'robotics news',
    'robotics community',
    'robotics parts',
    'robotics education',
  ],
  authors: [{ name: 'Xebotic' }],
  creator: 'Xebotic',
  publisher: 'Xebotic',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  ),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Xebotic',
    title: 'Xebotic - The Robotics Hub',
    description:
      'The definitive platform for the robotics industry - combining curated news, resources, commerce, and community.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Xebotic - The Robotics Hub',
    description:
      'The definitive platform for the robotics industry - combining curated news, resources, commerce, and community.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased bg-dark-950 text-dark-50`}
      >
        {children}
      </body>
    </html>
  )
}

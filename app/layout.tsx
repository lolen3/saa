import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Spotter.ai - AI Analytics Platform',
  description: 'Advanced AI analytics and machine learning tools for modern businesses. Transform your data into actionable insights with our cutting-edge platform.',
  keywords: ['AI analytics', 'machine learning', 'data intelligence', 'business analytics', 'artificial intelligence'],
  authors: [{ name: 'Spotter.ai Team' }],
  openGraph: {
    title: 'Spotter.ai - AI Analytics Platform',
    description: 'Transform your data into actionable insights with our advanced machine learning tools and analytics platform.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spotter.ai - AI Analytics Platform',
    description: 'Advanced AI analytics and machine learning tools for modern businesses.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} bg-gray-900 text-white antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-800 border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">S</span>
                  </div>
                  <span className="text-xl font-bold text-white">Spotter.ai</span>
                </div>
                <p className="text-gray-400 mb-4 max-w-md">
                  Transform your data into actionable insights with our advanced AI analytics and machine learning platform.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Products</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/products/analytics" className="hover:text-white transition-colors">AI Analytics</a></li>
                  <li><a href="/products/ml-tools" className="hover:text-white transition-colors">ML Tools</a></li>
                  <li><a href="/products/data-intelligence" className="hover:text-white transition-colors">Data Intelligence</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
                  <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 mt-8">
              <p className="text-gray-400 text-center">
                © 2024 Spotter.ai. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

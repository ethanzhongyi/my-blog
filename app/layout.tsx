// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '我的博客',
  description: '一个基于 Next.js 的现代博客',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {/* 导航栏 */}
          <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4">
              <div className="flex h-16 items-center justify-between">
                <div className="flex items-center space-x-8">
                  <Link href="/" className="text-xl font-bold">
                    我的博客
                  </Link>
                  <div className="hidden md:flex space-x-6">
                    <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                      首页
                    </Link>
                    <Link href="/posts" className="text-gray-600 hover:text-gray-900 transition-colors">
                      文章
                    </Link>
                    <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                      关于
                    </Link>
                  </div>
                </div>
                <div className="hidden md:block">
                  <a href="/admin/create" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    写文章
                  </a>
                </div>
              </div>
            </div>
          </nav>

          {/* 主要内容 */}
          <main>{children}</main>

          {/* 页脚 */}
          <footer className="border-t bg-gray-50 mt-16">
            <div className="container mx-auto px-4 py-8">
              <div className="text-center text-gray-600">
                <p>&copy; 2024 我的博客. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}

import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Gem, 
  Home, 
  Database, 
  Users, 
  Settings, 
  BarChart3,
  ScanBarcode,
  Factory,
  Menu,
  X,
  CheckCircle2,
  AlertTriangle,
  Folder
} from 'lucide-react'
import NotificationCenter from '../Notifications/NotificationCenter'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'דשבורד', href: '/', icon: Home },
    { name: 'תיקי ייצור', href: '/production-files', icon: Folder },
    { name: 'ייבוא אבנים', href: '/stones/import', icon: Database },
    { name: 'ניהול אבנים', href: '/stones/manage', icon: Gem },
        { name: 'ניהול פועלים', href: '/workers', icon: Users },
        { name: 'החזרת אבנים', href: '/workers/return', icon: CheckCircle2 },
        { name: 'תהליכי ייצור', href: '/process', icon: Factory },
    { name: 'ניהול איכות', href: '/quality', icon: Settings },
    { name: 'גמולוגיה', href: '/gemology/comparison', icon: BarChart3 },
    { name: 'העלאת GIA', href: '/gemology/upload', icon: ScanBarcode },
    { name: 'תעודות משלוח', href: '/delivery', icon: Gem },
    { name: 'דוחות', href: '/reports', icon: BarChart3 },
    { name: 'תיקונים', href: '/rework', icon: AlertTriangle },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="flex h-screen">
      {/* Sidebar for desktop */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-diamond-800 pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <img src="/logo.svg" alt="יהלומי אלרון - Elron Diamonds" className="h-16 w-auto" />
          </div>
          <nav className="mt-8 flex-1 flex flex-col space-y-2 px-4">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'bg-diamond-700 text-white'
                      : 'text-diamond-200 hover:bg-diamond-700 hover:text-white'
                  }`}
                >
                  <Icon className="ml-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex">
            <div className="relative w-64">
              <div className="h-full bg-diamond-800 shadow-xl">
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center">
                    <img src="/logo.svg" alt="יהלומי אלרון" className="h-14" />
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="text-diamond-200 hover:text-white"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <nav className="mt-8 px-4 space-y-2">
                  {navigation.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                          isActive(item.href)
                            ? 'bg-diamond-700 text-white'
                            : 'text-diamond-200 hover:bg-diamond-700 hover:text-white'
                        }`}
                      >
                        <Icon className="ml-3 h-5 w-5" />
                        {item.name}
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-500 hover:text-gray-700"
              >
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="mr-4 text-2xl font-bold text-diamond-900">
                {navigation.find(item => item.href === location.pathname)?.name || 'דשבורד'}
              </h1>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <NotificationCenter />
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">מנהל מערכת</p>
                <p className="text-sm text-gray-500">יהלומי אלרון בע״מ</p>
              </div>
              <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">א</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
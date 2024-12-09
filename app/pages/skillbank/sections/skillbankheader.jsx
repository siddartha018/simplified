'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Phone, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Component() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="min-h-[50vh] bg-[#e6f0ff]">
      <header className="bg-white">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/">
              <motion.div 
                className="flex items-center space-x-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg" />
                <div className="flex flex-col">
                  <span className="text-xl font-bold">AcoCV</span>
                  <span className="text-xs text-gray-500 -mt-1">by simplified</span>
                </div>
              </motion.div>
            </Link>

            {/* Navigation Links (Hidden on mobile) */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/pages/about" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                About Us
              </Link>
              <Link 
                href="/pages/resume" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Resume
              </Link>
              <Link 
                href="/pages/event" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Events
              </Link>
              <Link 
                href="/pages/pricing" 
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Pricing
              </Link>
              {/* <Link href="/pages/skillbank" className="text-gray-700 hover:text-gray-900">SkillBank</Link> */}
            </div>

            {/* Right Side Icons and Button */}
            <div className="flex items-center space-x-6">
              {/* <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-700 hover:text-gray-900"
              >
                <Search className="w-5 h-5" />
              </motion.button> */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-700 hover:text-gray-900"
                onClick={() => window.location.href = '/pages/contact'}
              >
                <Phone className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-6 py-2 rounded-full"
                onClick={() => window.location.href = '/pages/contact'}
              >
                Contact
              </motion.button>
              <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-gray-100 rounded-full">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50"
          >
            <div className="p-4">
              <button onClick={toggleSidebar} className="mb-4">
                <X className="w-6 h-6" />
              </button>
              <div className="flex flex-col gap-4">
                <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
                <Link href="/pages/about" className="text-gray-700 hover:text-gray-900">About Us</Link>
                <Link href="/pages/resume" className="text-gray-700 hover:text-gray-900">Resume</Link>
                <Link href="/pages/event" className="text-gray-700 hover:text-gray-900">Events</Link>
                <Link href="/pages/pricing" className="text-gray-700 hover:text-gray-900">Pricing</Link>
                <Link href="/pages/skillbank" className="text-gray-700 hover:text-gray-900">SkillBank</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <h1 className="text-6xl font-bold text-gray-900">Skill bank</h1>
          <nav className="flex justify-center items-center space-x-2 text-gray-600">
            <Link href="#" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span>{'>'}</span>
            <span className="text-gray-400">Skill Bank</span>
          </nav>
        </motion.div>
      </div>
    </div>
  )
}
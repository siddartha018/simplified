'use client'

import { motion } from 'framer-motion'
import { Users, Layout, BarChart, Users2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const impactData = [
  {
    icon: Users,
    number: 250, // Changed to number for animation
    text: 'mentors & teachers',
  },
  {
    icon: Users2,
    number: 10000, // Changed to number for animation
    text: 'students worldwide',
  },
  {
    icon: Layout,
    number: 80000, // Changed to number for animation
    text: 'eye-catching templates',
  },
  {
    icon: BarChart,
    number: 2500, // Changed to number for animation
    text: 'students community',
  },
]

const tabContent = {
  'Our Story': 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
  'Mission': 'Our mission is to democratize design education by providing accessible, high-quality resources to students worldwide. We believe everyone should have the opportunity to learn and grow in the field of design.',
  'Vision': 'We envision a future where quality design education is accessible to all, fostering a global community of creative professionals who can shape the future of digital design and innovation.',
}

export default function Component() {
  const [activeTab, setActiveTab] = useState('Our Story')
  const [animatedNumbers, setAnimatedNumbers] = useState(impactData.map(() => 0)); // State for animated numbers

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedNumbers((prev) => 
        prev.map((num, index) => {
          const target = impactData[index].number;
          return num < target ? Math.min(num + Math.ceil(target / 100), target) : target; // Increment towards target
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-['Inter'] p-8">
      {/* Impact Numbers Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto mb-24"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {impactData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 text-blue-500">
                <item.icon size={32} />
              </div>
              <motion.h3 
                className="text-3xl font-bold text-gray-900 mb-2"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {animatedNumbers[index]}{/* Display animated number */}
              </motion.h3>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Education Section */}
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Images Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative grid gap-4"
          >
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Education image 1"
                width={400}
                height={300}
                className="object-cover w-full h-[300px]"
              />
            </div>
            <div className="rounded-2xl overflow-hidden ml-12">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Education image 2"
                width={400}
                height={300}
                className="object-cover w-full h-[300px]"
              />
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              We&apos;re Democratizing<br />Online Design Education
            </h2>

            {/* Tabs */}
            <div className="flex space-x-6 border-b">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-lg font-medium transition-colors relative ${
                    activeTab === tab ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <p className="text-gray-600 leading-relaxed">
                {tabContent[activeTab]}
              </p>
              <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700">
                Our goal is to provide you with the necessary resources and advice to turn my business idea into a reality.
              </blockquote>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
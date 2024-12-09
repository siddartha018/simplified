'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MousePointerClick, FileText, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: MousePointerClick,
    title: 'Subscribe',
    description: 'Select your plan level to get started. You\'ll get access within 24 hours after start using your designs.'
  },
  {
    icon: FileText,
    title: 'Receive',
    description: 'Start receiving your designs within 2-3 business days, or even sooner for smaller tasks. Yes, it can be that fast!'
  },
  {
    icon: TrendingUp,
    title: 'Continue',
    description: 'Approve your designs or request revisions. We\'ll not stop design until you\'re thrilled. Your satisfaction is our commitment.'
  },
  {
    icon: FileText,
    title: 'Receive',
    description: 'Start receiving your designs within 2-3 business days, or even sooner for smaller tasks. Yes, it can be that fast!'
  },
  {
    icon: FileText,
    title: 'Receive',
    description: 'Start receiving your designs within 2-3 business days, or even sooner for smaller tasks. Yes, it can be that fast!'
  }
]

const Arrow = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="hidden md:block absolute"
    style={{ right: '-60px', top: '50%', transform: 'translateY(-50%)' }}
  >
    <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 30C0 13.4315 13.4315 0 30 0H90C106.569 0 120 13.4315 120 30V30C120 46.5685 106.569 60 90 60H30C13.4315 60 0 46.5685 0 30V30Z" fill="#E6F0FF"/>
      <path d="M95 30L80 22.6795V37.3205L95 30ZM30 31H81V29H30V31Z" fill="#3B82F6"/>
    </svg>
  </motion.div>
)

export default function WorkProcess() {
  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4"
          >
            Work Process
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-4"
          >
            We Design You Grow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600"
          >
            Our Process is as simple as possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {steps.slice(0, 3).map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative text-center px-4"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                {React.createElement(step.icon, { className: "w-8 h-8 text-blue-600" })}
              </div>
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
              {index < 2 && (
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <Arrow />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {steps.slice(3).map((step, index) => (
            <motion.div
              key={index + 3}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index + 3) * 0.2 }}
              className="relative text-center px-4"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                {React.createElement(step.icon, { className: "w-8 h-8 text-blue-600" })}
              </div>
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
              {index === 0 && (
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <Arrow />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


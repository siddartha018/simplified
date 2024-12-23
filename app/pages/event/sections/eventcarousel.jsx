'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const events = [
  { 
    id: 1, 
    name: "Summer Music Festival", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-pink-500 to-orange-500"
  },
  { 
    id: 2, 
    name: "Tech Conference 2023", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-blue-500 to-purple-500" 
  },
  { 
    id: 3, 
    name: "Food & Wine Expo", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-green-500 to-teal-500"
  },
  { 
    id: 4, 
    name: "Art Gallery Opening", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-red-500 to-pink-500"
  },
  { 
    id: 5, 
    name: "Marathon City Run", 
    image: "/placeholder.svg?height=400&width=600", 
    color: "from-yellow-500 to-orange-500"
  },
  { 
    id: 6, 
    name: "Fashion Week", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-purple-500 to-indigo-500"
  },
  { 
    id: 7, 
    name: "Book Fair", 
    image: "/placeholder.svg?height=400&width=600",
    color: "from-cyan-500 to-blue-500"
  },
]

const EventCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length)
      }, 3000) // Slower auto-change for better viewing

      return () => clearInterval(interval)
    }
  }, [isPaused])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + events.length) % events.length)
  }

  const visibleEvents = [
    events[currentIndex],
    events[(currentIndex + 1) % events.length],
    events[(currentIndex + 2) % events.length],
  ]

  return (
    <div className="relative w-full max-w-7xl mx-auto overflow-hidden py-16 px-4">
      <div 
        className="relative h-[500px] flex space-x-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence initial={false}>
          {visibleEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{ 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              className="relative w-1/3 h-full rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-20`} />
              <Image
                src={event.image}
                alt={event.name}
                layout="fill"
                objectFit="cover"
                className="rounded-3xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 rounded-3xl">
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-white text-2xl font-bold mb-2"
                >
                  {event.name}
                </motion.h2>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  className={`h-1 bg-gradient-to-r ${event.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.button
        className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-full p-4 hover:bg-white/20 transition-all duration-200 border border-white/20"
        onClick={prevSlide}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </motion.button>

      <motion.button
        className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-full p-4 hover:bg-white/20 transition-all duration-200 border border-white/20"
        onClick={nextSlide}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </motion.button>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {events.map((event, index) => (
          <motion.div
            key={index}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === currentIndex 
                ? `bg-gradient-to-r ${event.color} shadow-lg scale-125` 
                : 'bg-white/50'
            }`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default EventCarousel

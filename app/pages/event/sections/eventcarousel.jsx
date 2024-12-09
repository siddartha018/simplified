'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const events = [
  { id: 1, name: "Summer Music Festival", image: "/placeholder.svg?height=400&width=600" },
  { id: 2, name: "Tech Conference 2023", image: "/placeholder.svg?height=400&width=600" },
  { id: 3, name: "Food & Wine Expo", image: "/placeholder.svg?height=400&width=600" },
  { id: 4, name: "Art Gallery Opening", image: "/placeholder.svg?height=400&width=600" },
  { id: 5, name: "Marathon City Run", image: "/placeholder.svg?height=400&width=600" },
  { id: 6, name: "Fashion Week", image: "/placeholder.svg?height=400&width=600" },
  { id: 7, name: "Book Fair", image: "/placeholder.svg?height=400&width=600" },
]

const EventCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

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
    <div className="relative w-full max-w-6xl mx-auto overflow-hidden py-8">
      <div className="relative h-[400px] flex space-x-4">
        <AnimatePresence initial={false}>
          {visibleEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="relative w-1/3 h-full"
            >
              <Image
                src={event.image}
                alt={event.name}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-start p-4">
                <h2 className="text-white text-xl font-bold truncate">
                  {event.name}
                </h2>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-all duration-200"
        onClick={prevSlide}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className="w-6 h-6 text-black" />
      </motion.button>

      <motion.button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-all duration-200"
        onClick={nextSlide}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight className="w-6 h-6 text-black" />
      </motion.button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {events.map((_, index) => (
          <motion.div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default EventCarousel

'use client'

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight, BookOpen, Users, Star } from 'lucide-react'
import Image from "next/image"
const courses = [
  {
    title: "React",
    description: "It is long established fact that a reader will be distracted.",
    lessons: 12,
    students: 50,
    price: 70,
    originalPrice: 120,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "React",
    description: "It is long established fact that a reader will be distracted.",
    lessons: 12,
    students: 50,
    price: 70,
    originalPrice: 120,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "React",
    description: "It is long established fact that a reader will be distracted.",
    lessons: 12,
    students: 50,
    price: 70,
    originalPrice: 120,
    image: "/placeholder.svg?height=200&width=400",
  },
]

export default function Component() {
  const [currentIndex, setCurrentIndex] = useState(1)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % courses.length)
  }

  const previous = () => {
    setCurrentIndex((prev) => (prev - 1 + courses.length) % courses.length)
  }

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12">Pricing</h2>

      <div className="relative">
        <div className="flex justify-center items-center gap-6">
          <motion.button
            onClick={previous}
            className="absolute left-0 lg:-left-12 z-10 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center"
            whileHover={{ scale: 1.1, backgroundColor: "#93C5FD" }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            aria-label="Previous course"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                className={`relative rounded-2xl overflow-hidden ${
                  index === 1 ? "bg-blue-50 ring-2 ring-blue-500" : "bg-white"
                } shadow-lg ${index === 1 ? "md:scale-125 z-10" : "scale-100"}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover="hover"
              >
                <motion.div
                  className="relative"
                  variants={{
                    hover: { scale: 1.05 }
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Image
                    src={course.image}
                    alt=""
                    width={800}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
                  <motion.div
                    className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold"
                    variants={{
                      hover: { scale: 1.1, rotate: -3 }
                    }}
                  >
                    -40% Off
                  </motion.div>
                </motion.div>

                <div className="p-6">
                  <div className="flex gap-6 mb-4 text-gray-600">
                    <motion.div
                      className="flex items-center gap-2"
                      variants={{
                        hover: { x: 5 }
                      }}
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{course.lessons} Lessons</span>
                    </motion.div>
                    <motion.div
                      className="flex items-center gap-2"
                      variants={{
                        hover: { x: 5 }
                      }}
                    >
                      <Users className="w-4 h-4" />
                      <span>{course.students} students</span>
                    </motion.div>
                  </div>

                  <motion.h3
                    className="text-2xl font-bold mb-2"
                    variants={{
                      hover: { color: "#2563EB", x: 5 }
                    }}
                  >
                    {course.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-600 mb-4"
                    variants={{
                      hover: { x: 5 }
                    }}
                  >
                    {course.description}
                  </motion.p>

                  <motion.div
                    className="flex items-center gap-1 mb-4"
                    variants={{
                      hover: { scale: 1.05 }
                    }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-gray-600 ml-2">(Reviews)</span>
                  </motion.div>

                  <div className="flex items-center justify-between">
                    <motion.div
                      className="flex items-center gap-2"
                      variants={{
                        hover: { scale: 1.05, x: 5 }
                      }}
                    >
                      <span className="text-2xl font-bold">${course.price}</span>
                      <span className="text-gray-400 line-through">${course.originalPrice}</span>
                    </motion.div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        index === 1
                          ? "bg-blue-500 text-white hover:bg-blue-600"
                          : "text-blue-500 hover:text-blue-600"
                      }`}
                    >
                      {index === 1 ? "Get Now" : "Learn More →"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={next}
            className="absolute right-0 lg:-right-12 z-10 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center"
            whileHover={{ scale: 1.1, backgroundColor: "#93C5FD" }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            aria-label="Next course"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
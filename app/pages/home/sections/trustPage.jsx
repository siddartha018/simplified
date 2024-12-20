'use client'

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, MessageCircle, Award, ArrowRight } from 'lucide-react'
import Image from "next/image"
const courses = [
  {
    id: 1,
    title: "Full Stack Developer",
    description: "Code your way to limitless opportunities.",
    lessons: 0, // Replace with years of experience if relevant
    students: 0, // Replace with relevant data if needed
    rating: 5,
    reviews: 128,
    originalPrice: 120, // Replace with expected salary if relevant
    discountedPrice: 70, // Replace with current salary if relevant
    image: "data:image/jpeg;base64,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"
  },
  {
    id: 2,
    title: "Data Scientist",
    description: "Unleash the power of data-driven insights.",
    lessons: 0, // Replace with years of experience if relevant
    students: 0, // Replace with relevant data if needed
    rating: 5,
    reviews: 150,
    originalPrice: 130, // Replace with expected salary if relevant
    discountedPrice: 75, // Replace with current salary if relevant
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 3,
    title: "UI/UX Designer",
    description: "Design resumes as striking as your work.",
    lessons: 0, // Replace with years of experience if relevant
    students: 0, // Replace with relevant data if needed
    rating: 5,
    reviews: 112,
    originalPrice: 110, // Replace with expected salary if relevant
    discountedPrice: 65, // Replace with current salary if relevant
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 4,
    title: "Mechanical Engineer",
    description: "Engineered to showcase your technical brilliance.",
    lessons: 0,
    students: 0,
    rating: 5,
    reviews: 100,
    originalPrice: 120,
    discountedPrice: 70,
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 5,
    title: "Cloud Engineer",
    description: "Build your career on a solid cloud foundation.",
    lessons: 0,
    students: 0,
    rating: 5,
    reviews: 90,
    originalPrice: 125,
    discountedPrice: 80,
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 6,
    title: "Product Manager",
    description: "Leading products, delivering exceptional results.",
    lessons: 0,
    students: 0,
    rating: 5,
    reviews: 85,
    originalPrice: 130,
    discountedPrice: 85,
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 7,
    title: "Accounting",
    description: "Precision and numbers, perfectly presented.",
    lessons: 0,
    students: 0,
    rating: 5,
    reviews: 95,
    originalPrice: 110,
    discountedPrice: 70,
    image: "/placeholder.svg?height=400&width=400"
  },
  {
    id: 8,
    title: "Marketing",
    description: "Sell your skills with standout creativity.",
    lessons: 0,
    students: 0,
    rating: 5,
    reviews: 100,
    originalPrice: 115,
    discountedPrice: 75,
    image: "/placeholder.svg?height=400&width=400"
  }
];


const Button = ({ children, className, ...props }) => (
  <button
    className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${className}`}
    {...props}
  >
    {children}
  </button>
)

const Badge = ({ children, className }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
)

const Card = ({ children, className }) => (
  <div className={`bg-white rounded-2xl overflow-hidden shadow-lg ${className}`}>
    {children}
  </div>
)

export default function Component() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    const countInterval = setInterval(() => {
      setCount(prevCount => (prevCount < 10000 ? prevCount + 100 : prevCount));
    }, 50);

    const satisfactionInterval = setInterval(() => {
      setSatisfaction(prevSatisfaction => (prevSatisfaction < 100 ? prevSatisfaction + 1 : prevSatisfaction));
    }, 50);

    return () => {
      clearInterval(countInterval);
      clearInterval(satisfactionInterval);
    };
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % courses.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + courses.length) % courses.length);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Course Carousel Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <div className="overflow-hidden">
            <div className="relative flex justify-center gap-6">
              <AnimatePresence initial={false}>
                {[-1, 0, 1].map((offset) => {
                  const index = (currentIndex + offset + courses.length) % courses.length;
                  const course = courses[index];
                  return (
                    <motion.div
                      key={course.id}
                      initial={{ scale: 0.8, opacity: 0, y: 50 }}
                      animate={{ 
                        scale: offset === 0 ? 1 : 0.8, 
                        opacity: offset === 0 ? 1 : 0.6,
                        y: 0
                      }}
                      exit={{ scale: 0.8, opacity: 0, y: -50 }}
                      transition={{ duration: 0.5 }}
                      className="w-full max-w-sm flex-shrink-0"
                    >
                      <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                        <div className="relative">
                          <Image
                            src={course.image}
                            alt="Course thumbnail"
                            width={400}
                            height={192}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-blue-500 text-white">{course.lessons} lessons</Badge>
                            <Badge className="bg-purple-500 text-white">{course.students} students</Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-sm font-semibold text-blue-600 mb-2">{course.title}</h3>
                          <h4 className="text-xl font-bold mb-2">React</h4>
                          <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                          <div className="flex items-center gap-2 mb-4">
                            {Array.from({ length: course.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                            <span className="text-sm text-gray-500">({course.reviews} Reviews)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl font-bold text-gray-900">${course.discountedPrice}</span>
                              <span className="text-sm text-gray-500 line-through">${course.originalPrice}</span>
                            </div>
                            <Button className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                              Learn More
                              <ArrowRight className="w-4 h-4 inline-block ml-2" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
          <Button
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg hover:bg-gray-100 p-2 rounded-full"
            onClick={prevSlide}
            aria-label="Previous course"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg hover:bg-gray-100 p-2 rounded-full"
            onClick={nextSlide}
            aria-label="Next course"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }} // This allows the animation to trigger every time the section comes into view
              transition={{ duration: 0.5 }}
              className="text-center md:text-left"
            >
              <h2 className="text-3xl font-bold mb-2">
                Trusted by 
                <br />
                <motion.span 
                  className="text-6xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }} // Updated to trigger on scroll
                  viewport={{ once: false }} // This allows the animation to trigger every time the section comes into view
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {count.toLocaleString()}
                </motion.span>
              </h2>
              <p className="text-gray-600 ">Happy candidates across Asia</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }} // This allows the animation to trigger every time the section comes into view
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center md:text-left"
            >
              <h2 className="text-3xl font-bold mb-2">
              Having offered 
                <br />
                <motion.span 
                  className="text-6xl bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }} // Updated to trigger on scroll
                  viewport={{ once: false }} // This allows the animation to trigger every time the section comes into view
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {satisfaction}%
                </motion.span>
              </h2>
              <p className="text-gray-600 ">Satisfactory services to everyone</p>
            </motion.div>
          </div>
        </div>
      </section>

      
    
    </div>
  )
}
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
    image: "/placeholder.svg?height=400&width=400"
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
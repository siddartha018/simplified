'use client'

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"

// Expanded courses array with 9 courses
const courses = [
  {
    id: 1,
    image: "/images/course1.jpg"
  },
  {
    id: 2, 
    image: "/images/course2.jpg"
  },
  {
    id: 3,
    image: "/images/course3.jpg"
  },
  {
    id: 4,
    image: "/images/course4.jpg"
  },
  {
    id: 5,
    image: "/images/course5.jpg"
  },
  {
    id: 6,
    image: "/images/course6.jpg"
  },
  {
    id: 7,
    image: "/images/course7.jpg"
  },
  {
    id: 8,
    image: "/images/course8.jpg"
  },
  {
    id: 9,
    image: "/images/course9.jpg"
  }
];

export default function TrustPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    // Auto change slides every 2 seconds
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % courses.length);
    }, 2000);

    const countInterval = setInterval(() => {
      setCount(prevCount => (prevCount < 10000 ? prevCount + 100 : prevCount));
    }, 50);

    const satisfactionInterval = setInterval(() => {
      setSatisfaction(prevSatisfaction => (prevSatisfaction < 100 ? prevSatisfaction + 1 : prevSatisfaction));
    }, 50);

    return () => {
      clearInterval(slideInterval);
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
    <div className="w-full bg-gradient-to-br from-blue-50 to-purple-50">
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
                      <div className="bg-white rounded-2xl overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105">
                        <Image
                          src={course.image}
                          alt={`Course ${course.id}`}
                          width={400}
                          height={300}
                          className="w-full h-[300px] object-cover"
                          priority
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg hover:bg-gray-100 p-2 rounded-full"
            onClick={prevSlide}
            aria-label="Previous course"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg hover:bg-gray-100 p-2 rounded-full"
            onClick={nextSlide}
            aria-label="Next course"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      
    </div>
  )
}
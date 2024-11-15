'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Tyler",
    role: "Marketing Manager",
    image: "/placeholder.svg?height=400&width=400",
    content: "Ocera offers an incredible range of courses that are both affordable and high-quality. The instructors are passionate and knowledgeable.",
    rating: 4,
  },
  {
    id: 2,
    name: "James P. Gunn",
    role: "Software Developer",
    image: "/placeholder.svg?height=400&width=400",
    content: "Ocera has surpassed all my expectations. The interactive lessons and engaging content kept me motivated throughout the course.",
    rating: 4,
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "UX Designer",
    image: "/placeholder.svg?height=400&width=400",
    content: "The course material is well-structured and the platform is incredibly user-friendly. I've learned so much in such a short time.",
    rating: 5,
  },
];

export default function Component() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 2;
  const pageCount = Math.ceil(testimonials.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % pageCount);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + pageCount) % pageCount);
  };

  const currentTestimonials = testimonials.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDF8F2] to-[#E8F4F0] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium tracking-wider text-gray-900 mb-4">
            TESTIMONIALS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#002E25]">
            Our Most Satisfied Students
          </h2>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="wait">
              {currentTestimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-32 h-32 rounded-lg object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {testimonial.name}
                        </h3>
                        <p className="text-gray-600 mb-4">{testimonial.role}</p>
                        <p className="text-gray-800 mb-4 leading-relaxed">
                          {testimonial.content}
                        </p>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < testimonial.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center space-x-4 mt-12">
            <button
              onClick={prevPage}
              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextPage}
              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

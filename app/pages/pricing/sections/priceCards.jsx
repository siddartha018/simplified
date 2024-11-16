'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Image from 'next/image';

const courseData = Array(12).fill({
  title: 'Resume Master',
  technology: 'React',
  description: 'It is long established fact that a reader will be distracted.',
  image: '/placeholder.svg?height=200&width=300',
  currentPrice: 70,
  originalPrice: 120,
  reviews: 5
});

const CourseCard = ({ course, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, delay: index * 0.1 }}
    className="bg-[#EEF2FF] rounded-2xl overflow-hidden p-4 hover:shadow-lg transition-shadow"
  >
    <h3 className="text-xl font-semibold mb-4">{course.title}</h3>
    <div className="relative mb-4">
      <Image
        src={course.image}
        alt={course.title}
        width={300}
        height={200}
        className="w-full h-48 object-cover rounded-xl"
      />
      <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
        -40%
      </div>
    </div>
    <h4 className="text-lg font-semibold mb-2">{course.technology}</h4>
    <p className="text-gray-600 text-sm mb-4">{course.description}</p>
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      ))}
      <span className="text-sm text-gray-500 ml-2">(Reviews)</span>
    </div>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold">${course.currentPrice}</span>
        <span className="text-gray-400 line-through">${course.originalPrice}</span>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
      >
        Get Now
      </motion.button>
    </div>
  </motion.div>
);

const CoursesGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;
  const totalPages = Math.ceil(courseData.length / coursesPerPage);

  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = courseData.slice(indexOfFirstCourse, indexOfLastCourse);

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <AnimatePresence mode="wait">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentCourses.map((course, index) => (
            <CourseCard key={index} course={course} index={index} />
          ))}
        </div>
      </AnimatePresence>

      <div className="flex justify-center items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevPage}
          disabled={currentPage === 1}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-50 disabled:opacity-50"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        {[...Array(totalPages)].map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCurrentPage(index + 1)}
            className={`w-10 h-10 flex items-center justify-center rounded-full ${
              currentPage === index + 1
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {index + 1}
          </motion.button>
        ))}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-50 disabled:opacity-50"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default CoursesGrid;
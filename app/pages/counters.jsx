'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const skills = [
  { name: 'AGCV', percentage: 98 },
  { name: 'Kanva', percentage: 30 },
  { name: 'Ms Word', percentage: 10 },
];

const colleges = Array(8).fill('/placeholder.svg?height=80&width=80');

export default function AgencyLanding() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () =>
    setCurrentIndex((prevIndex) => (prevIndex + 1) % colleges.length);

  const prev = () =>
    setCurrentIndex((prevIndex) =>
      prevIndex - 1 < 0 ? colleges.length - 1 : prevIndex - 1
    );

  return (
    <div className="min-h-screen bg-[#e6f0ff] p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Hero Section */}
        <motion.div
          className="space-y-6 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#333333]">
            Powerful Agency for corporate business.
          </h1>
          <p className="text-[#666666] text-lg">
            We strive to develop real-world web solutions that are ideal for
            small to large projects with bespoke project requirements. We create
            compelling web designs, which are the right fit for your target
            groups and also deliver optimized solutions.
          </p>
        </motion.div>

        {/* Skills Section */}
        <div className="space-y-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-between text-sm font-medium text-[#333333]">
                <span>{skill.name}</span>
                <span>{skill.percentage}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    skill.name === 'AGCV'
                      ? 'bg-[#ff6b6b]'
                      : skill.name === 'Kanva'
                      ? 'bg-[#4dabf7]'
                      : 'bg-[#37b24d]'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.percentage}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* College Collaboration Section */}
        <div className="space-y-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-center text-[#333333]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Our College Collaboration
          </motion.h2>

          {/* Carousel */}
          <div className="relative">
            <div className="overflow-hidden">
              <motion.div
                className="flex items-center justify-center gap-8 py-8"
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ duration: 0.5 }}
              >
                {colleges.map((logo, index) => (
                  <motion.img
                    key={index}
                    src={logo}
                    alt={`College logo ${index + 1}`}
                    className="w-20 h-20 object-contain flex-shrink-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  />
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Previous college"
              >
                <ChevronLeft className="h-6 w-6 text-gray-600" />
              </button>
              <button
                onClick={next}
                className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Next college"
              >
                <ChevronRight className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

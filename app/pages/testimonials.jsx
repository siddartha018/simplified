'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from "next/image"
export default function Component() {
  const [currentIndex, setCurrentIndex] = useState(1);

  const testimonials = [
    {
      name: 'Jessica Davis',
      role: 'Student',
      image: '/placeholder.svg?height=100&width=100',
      quote:
        'An exceptional learning environment with top-notch faculty members opportunities for growth.',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Student',
      image: '/placeholder.svg?height=100&width=100',
      quote:
        'The university offers excellent academic programs, great facilities, supportive professors who truly care about students.',
    },
    {
      name: 'Megan Wong',
      role: 'Student',
      image: '/placeholder.svg?height=100&width=100',
      quote:
        'Exceptional academic support and an inspiring environment that helps students reach their fullest potential.',
    },
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-2">
        <h2 className="text-[40px] font-bold text-[#333333]">Our Testimonial</h2>
        <div className="space-y-1">
          <p className="text-[#666666]">What Student Say About Our</p>
          <p className="text-[#666666]">Online Education Course</p>
        </div>
      </div>

      <div className="mt-20 relative max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e6f0ff] hover:bg-[#d9e8ff] transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#333333]" />
          </button>

          <div className="flex gap-6 items-center">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className={`w-[400px] relative ${
                  index === currentIndex
                    ? 'bg-[#e6f0ff] scale-105 shadow-lg'
                    : 'bg-white'
                } rounded-2xl p-8`}
                animate={{
                  scale: index === currentIndex ? 1.05 : 1,
                  opacity: index === currentIndex ? 1 : 0.7,
                }}
                transition={{ duration: 0.3 }}
              >
                {index === currentIndex && (
                  <>
                    <div className="absolute -left-3 top-12 text-[#4dabf7] text-6xl">&ldquo;</div>
                    <div className="absolute -right-3 bottom-12 text-[#4dabf7] text-6xl">&rdquo;</div>
                  </>
                )}
                <div className="flex flex-col items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="text-center">
                    <h3 className="font-semibold text-[#333333]">{testimonial.name}</h3>
                    <p className="text-sm text-[#666666]">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[#4dabf7] fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[#666666] text-center">{testimonial.quote}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <button
            onClick={next}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e6f0ff] hover:bg-[#d9e8ff] transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#333333]" />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-12 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-[#4dabf7]' : 'bg-[#e6f0ff]'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

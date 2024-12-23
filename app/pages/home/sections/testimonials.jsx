'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from "next/image"

export default function Component() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'B.Tech, Computer Science',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_yYmqglwWA3MVulz1SfE-ONlEM8LMeaLsrw&s',
      quote: 'AcoCV made my resume perfect! Landed interviews instantly!',
    },
    {
      name: 'Rohan Patil', 
      role: 'MBA, Marketing',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn0XRPzHV-u1D0dIv5lYHr7TApi3N5aFDL2g&s',
      quote: 'Personalized service and ATS-friendly resume. Truly outstanding experience!',
    },
    {
      name: 'Anjali Gupta',
      role: 'B.E., Mechanical Engineering', 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBkQARO-O3VGTP256c5wNTRab3cOzueyn9Dg&s',
      quote: 'Resume was tailored perfectly. HR shortlisting became so much easier!',
    },
    {
      name: 'Karthik Iyer',
      role: 'M.Tech, Data Science',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSemXIMv5heesfHDizCNOqAhEJZWVWLar6SDQ&s', 
      quote: 'My CV now stands out. Got multiple interview calls quickly!',
    },
    {
      name: 'Sneha Joshi',
      role: 'B.Des, UI/UX Design',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJI-2ZamJfQXQEOw71C841hFg9SwG3G_Ut5Q&s',
      quote: 'Amazing designs and professional quality. My dream job feels closer now!',
    },
    {
      name: 'Arjun Singh',
      role: 'B.Com, Accounting and Finance',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTos6azT4olcW8cQDG_M6w7r2NwKByk-ee2nw&s',
      quote: 'Highly detailed and professional resumes. Colleges should tie-up with them!',
    }
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        next();
      }, 2000); // Changed to 5 seconds for better readability
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  return (
    <div className="py-16 px-8">
      <div className="max-w-4xl mx-auto text-center space-y-2">
        <h2 className="text-[40px] font-bold text-[#333333]">Our Testimonials</h2>
        <div className="space-y-1">
          <p className="text-[#666666]">What Our Clients Say About</p>
          <p className="text-[#666666]">Our Resume Services</p>
        </div>
      </div>

      <div className="mt-20 relative max-w-7xl mx-auto overflow-hidden">
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e6f0ff] hover:bg-[#d9e8ff] transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#333333]" />
          </button>

          <div className="flex gap-6 items-center">
            <AnimatePresence mode="wait">
              {[0, 1, 2].map((offset) => {
                const index = (currentIndex + offset) % testimonials.length;
                const testimonial = testimonials[index];
                const isCenter = offset === 1;
                
                return (
                  <motion.div
                    key={`${index}-${offset}`}
                    className={`w-[400px] relative ${
                      isCenter ? 'bg-[#e6f0ff] scale-105 shadow-lg' : 'bg-white'
                    } rounded-2xl p-6`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{
                      scale: isCenter ? 1.05 : 1,
                      opacity: 1,
                      x: 0
                    }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    {isCenter && (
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
                        priority={isCenter}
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
                      <p className="text-[#666666] text-center text-sm">{testimonial.quote}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          
          <button
            onClick={next}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e6f0ff] hover:bg-[#d9e8ff] transition-colors z-10"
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

'use client'

import { motion } from "framer-motion"
import Image from "next/image"
const industries = [
  { icon: "/icons/engineering.svg", label: "Engineering" },
  { icon: "/icons/mba.svg", label: "MBA" },
  { icon: "/icons/marketing.svg", label: "Marketing" },
  { icon: "/icons/finance.svg", label: "Finance" },
  { icon: "/icons/visa.svg", label: "VISA" },
  { icon: "/icons/software.svg", label: "Software" },
  { icon: "/icons/finance-2.svg", label: "Finance" },
  { icon: "/icons/manufacturing.svg", label: "Manufacturing" },
  { icon: "/icons/arts.svg", label: "ARTS" },
  { icon: "/icons/consultant.svg", label: "Consultant" },
]

export default function Component() {
  return (
    <section className="w-full">
      

      {/* Industries Section */}
      <div className="bg-[#2B2D42] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-12 sm:mb-20 max-w-4xl mx-auto leading-tight tracking-wide"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Serving our clients across
            <br className="hidden sm:block" />
            the diverse industries.
          </motion.h2>

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Lines */}
            <div className="absolute inset-0 grid grid-cols-2 sm:grid-cols-5 pointer-events-none">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`border-r border-white/10 h-full ${i < 1 ? 'hidden sm:block' : ''}`} />
              ))}
            </div>

            {/* Horizontal Lines */}
            <div className="absolute inset-0 grid grid-rows-5 sm:grid-rows-2 pointer-events-none">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`border-b border-white/10 w-full ${i > 1 ? 'hidden sm:block' : ''}`} />
              ))}
            </div>

            {/* Icons Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-0 relative">
              {industries.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center p-4 sm:p-8 group"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4 flex items-center justify-center">
                    <Image 
                      src={item.icon} 
                      alt={`${item.label} icon`}
                      width={48}
                      height={48}
                      className="w-8 h-8 sm:w-12 sm:h-12 group-hover:brightness-125 transition-all duration-300"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-medium tracking-wider group-hover:text-gray-300 transition-colors duration-300">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
            </div>
            {/* Partners Section */}
      <div className="max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16"
        >
          Trusted Partners
        </motion.h2>
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-5 items-center justify-items-center">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grayscale hover:grayscale-0 transition-all duration-300"
            >
              <div className="h-10 w-24 sm:h-12 sm:w-32 bg-gray-200 rounded" />
            </motion.div>
          ))}
        </div>
      </div>
         
        </div>
      </div>
    </section>
  )
}
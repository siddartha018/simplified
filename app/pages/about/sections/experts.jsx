'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
const teamMembers = [
  {
    name: 'Cameron Williamson',
    role: 'Web Designer',
    image: '/placeholder.svg?height=400&width=400'
  },
  {
    name: 'Jane Cooper',
    role: 'Senior Web Developer',
    image: '/placeholder.svg?height=400&width=400'
  },
  {
    name: 'Eleanor Pena',
    role: 'UI/UX Designer',
    image: '/placeholder.svg?height=400&width=400'
  },
  {
    name: 'Brooklyn Simmons',
    role: 'UI/UX Trainer',
    image: '/placeholder.svg?height=400&width=400'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export default function Component() {
  return (
    <div className="min-h-screen bg-white font-['Inter'] py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            Our Experts
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Meet your passionate Experts
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-square"
                >
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover"
                    width={400}
                    height={400}
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
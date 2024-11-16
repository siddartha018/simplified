'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { Plus } from 'lucide-react'
import Image from "next/image"
const caseStudies = [
  {
    id: 1,
    title: "Creative Art Direction",
    description: "A deep dive into color theory and brand identity",
    image: "/placeholder.svg?height=400&width=400",
    category: "Design",
    slug: "creative-art-direction"
  },
  {
    id: 2,
    title: "Culinary Excellence",
    description: "Crafting the perfect macaron experience",
    image: "/placeholder.svg?height=400&width=400",
    category: "Food",
    slug: "culinary-excellence"
  },
  {
    id: 3,
    title: "Educational Innovation",
    description: "Revolutionizing learning through design",
    image: "/placeholder.svg?height=400&width=400",
    category: "Education",
    slug: "educational-innovation"
  },
  {
    id: 4,
    title: "Literary Journey",
    description: "Transforming reading into visual art",
    image: "/placeholder.svg?height=400&width=400",
    category: "Literature",
    slug: "literary-journey"
  }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Recent Case Studies
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Explore our latest work and success stories
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              variants={item}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link href={`/case-studies/${study.slug}`}>
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 group-hover:shadow-2xl h-[400px]">
                  <div className="h-full relative">
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold bg-white/20 rounded-full backdrop-blur-sm">
                      {study.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                    <p className="text-sm text-white/80">{study.description}</p>
                  </div>

                  <div className="absolute top-4 right-4">
                    <motion.button
                      whileHover={{ rotate: 45 }}
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:bg-blue-600"
                    >
                      <Plus className="w-5 h-5 text-gray-900 group-hover:text-white" />
                    </motion.button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <Link
            href="/case-studies"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105"
          >
            View All Case Studies
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
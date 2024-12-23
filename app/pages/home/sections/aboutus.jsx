'use client'

import { motion } from 'framer-motion'
import { FileText, UserCheck, BarChart2, PhoneCall, Brain, Award } from 'lucide-react'

const values = [
  {
    icon: FileText, // Document icon for resume data
    title: "We Don't Dump Data",
    description: "We don't just dump data and leave you to fend for yourself. That's like giving you a fishing rod without any bait! Instead, our team of experts will craft a resume that will make you look so good, you'll want to hire yourself."
  },
  {
    icon: UserCheck, // User with checkmark for HR review
    title: "Reviewed by an HR", 
    description: "Every résumé is examined and compared, trend-wise, with the job description. Every resume is examined by an HR specialist from the relevant field or organization, and then authorized."
  },
  {
    icon: BarChart2, // Chart icon for ATS scoring
    title: "Live ATS Score",
    description: "Our innovative toolbar with a live ATS score checker makes it simple for our professionals to ensure that the resume consistently passes ATS, therefore all of our resumes are 100% ATS friendly."
  },
  {
    icon: PhoneCall, // Phone icon for personal calls
    title: "Making It More Personal",
    description: "Before any resume is produced, a professional will call you to learn more about your background, qualifications, humor, personality, and a host of other topics. That's how personal it is."
  },
  {
    icon: Brain, // Brain icon for AI
    title: "Powered by AI",
    description: "The most cutting-edge AI systems are tailored and used to produce resumes, resulting in resumes that are works of art. A CV that is the most!"
  },
  {
    icon: Award, // Trophy/award icon for standing out
    title: "Standout Among Others", 
    description: "Imagine 300 resumes in the hands of HR?? They then are just papers. Our resumes are designed in a way that HR cannot sort it to bin. We build it to freeze them."
  }
];


export default function ValuesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  return (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            The Values That Drive
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Everything We Do
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}


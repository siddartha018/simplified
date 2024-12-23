'use client'

import { motion } from 'framer-motion'
import { Rocket, PenTool, Cpu, UserCheck, Target, GraduationCap } from 'lucide-react'

const values = [
  {
    icon: Rocket,
    title: "Empowering Potential",
    description: "We believe in unlocking the unique potential of every candidate, ensuring they shine in their professional journey. Our expert team helps you showcase your true capabilities and stand out from the crowd."
  },
  {
    icon: PenTool,
    title: "Excellence in Craftsmanship", 
    description: "Every resume we create is a masterpiece—tailored, polished, and crafted to perfection. We combine industry expertise with meticulous attention to detail to create resumes that make lasting impressions."
  },
  {
    icon: Cpu,
    title: "Innovation at Core",
    description: "We leverage cutting-edge AI and expert knowledge to deliver resumes that stand out in a competitive market. Our innovative approach ensures your resume stays ahead of industry trends."
  },
  {
    icon: UserCheck,
    title: "Personalized Approach",
    description: "Each resume is as unique as the individual, built with attention to personality, skills, and aspirations. We take time to understand your story and craft a resume that authentically represents you."
  },
  {
    icon: Target,
    title: "Commitment to Success",
    description: "Your success is our mission, and we're dedicated to helping you land your dream job. We provide ongoing support and guidance throughout your professional journey."
  },
  {
    icon: GraduationCap,
    title: "Collaboration with Institutions",
    description: "We proudly partner with colleges and placement agencies to empower students at a larger scale. Our institutional partnerships help bridge the gap between education and employment."
  }
];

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
    <div className="min-h-screen bg-blue-50 font-['Inter'] py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            VALUES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            The Values That Drive<br />Everything We Do
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                backgroundColor: "#e6f0ff",
                transition: { duration: 0.2 }
              }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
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
'use client'

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { X } from 'lucide-react'

const skills = [
  {
    title: "Complex",
    parameters: 18,
    skills: [
      "Adaptive",
      "Resilience Cognitive",
      "Flexibility Cross",
      "Cultural fluency",
      "Empathetic",
      "Leadership Strategic",
      "Foresight Collaborative",
      "Problem-solving Emotional",
      "Intelligence Innovative",
      "Ideation Diplomatic",
      "Communication Systems",
      "Thinking Ethical decision",
      "Making Growth mindset",
      "Synergy"
    ]
  },
  {
    title: "Mechanical",
    parameters: 10,
    skills: [
      "Engineering Design",
      "CAD/CAM",
      "Thermodynamics",
      "Fluid Mechanics",
      "Material Science",
      "Manufacturing Processes",
      "Machine Design",
      "Quality Control",
      "Technical Drawing",
      "Project Management"
    ]
  },
  {
    title: "Easy",
    parameters: 10,
    skills: [
      "Time Management",
      "Basic Computing",
      "Communication",
      "Organization",
      "Teamwork",
      "Problem Solving",
      "Adaptability",
      "Critical Thinking",
      "Attention to Detail",
      "Basic Math"
    ]
  },
  {
    title: "Electrical",
    parameters: 5,
    skills: [
      "Circuit Analysis",
      "Electronics",
      "Power Systems",
      "Control Systems",
      "Signal Processing"
    ]
  },
  {
    title: "Communication",
    parameters: 9,
    skills: [
      "Verbal Communication",
      "Written Communication",
      "Presentation Skills",
      "Active Listening",
      "Negotiation",
      "Public Speaking",
      "Interpersonal Skills",
      "Conflict Resolution",
      "Cross-cultural Communication"
    ]
  },
  {
    title: "CSE",
    parameters: 15,
    skills: [
      "Programming",
      "Data Structures",
      "Algorithms",
      "Database Management",
      "Web Development",
      "Software Engineering",
      "Network Security",
      "Cloud Computing",
      "AI/ML",
      "Operating Systems",
      "Version Control",
      "System Design",
      "Testing",
      "DevOps",
      "Mobile Development"
    ]
  },
  {
    title: "Learning",
    parameters: 5,
    skills: [
      "Self-directed Learning",
      "Research Skills",
      "Note-taking",
      "Memory Techniques",
      "Study Planning"
    ]
  },
  {
    title: "Civil",
    parameters: 10,
    skills: [
      "Structural Analysis",
      "Construction Management",
      "Surveying",
      "Environmental Engineering",
      "Geotechnical Engineering",
      "Transportation Engineering",
      "Water Resources",
      "Materials Testing",
      "AutoCAD",
      "Project Planning"
    ]
  }
]

export default function Component() {
  const [selectedSkill, setSelectedSkill] = useState(null)

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      <motion.h2 
        className="text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Top Skills
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.title}
            className="relative bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12">
                <svg viewBox="0 0 100 100" className="w-full h-full text-blue-500">
                  <g transform="translate(50,50)">
                    {[0, 72, 144, 216, 288].map((angle, i) => (
                      <motion.circle
                        key={i}
                        r="6"
                        cx="30"
                        cy="0"
                        fill="currentColor"
                        transform={`rotate(${angle})`}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                      />
                    ))}
                  </g>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{skill.title}</h3>
                <p className="text-gray-600">{skill.parameters} parameters</p>
              </div>
              <motion.button
                className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2"
                style={{
                  background: "linear-gradient(to right, #FF3366, #FF6B6B)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSkill(skill)}
              >
                View Skills
                <motion.span
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >
                  →
                </motion.span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <motion.button
          className="px-6 py-3 rounded-full text-white font-medium"
          style={{
            background: "linear-gradient(to right, #4A90E2, #FF6B6B)",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = '/pages/resume'}
        >
          Explore more →
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedSkill && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
            />
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold">{selectedSkill.title} Skills</h3>
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="p-1 rounded-full hover:bg-gray-100"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-2">
                  {selectedSkill.skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      className="p-3 bg-blue-50 rounded-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
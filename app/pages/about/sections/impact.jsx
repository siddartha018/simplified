'use client'

import { motion } from 'framer-motion'
import { UserCheck, PenTool, GraduationCap, Users } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const impactData = [
  {
    icon: UserCheck, // More relevant - shows approved/successful candidates
    number: 10000,
    text: 'Happy candidates',
  },
  {
    icon: PenTool, // More relevant - represents design/creation
    number: 100,
    text: 'Designs',
  },
  {
    icon: GraduationCap, // More relevant - represents educational institutions
    number: 70,
    text: 'Institutions collaborated',
  },
  {
    icon: Users, // More relevant - represents group of mentors
    number: 30,
    text: 'Mentors onboard',
  },
];


const tabContent = {
  'Our Story': 'AcoCV was founded by Pournendra and co-founder Dinesh Patil in India with a simple yet powerful vision: to transform the way resumes are created and help individuals land their dream jobs. What started as a direct service to students has grown exponentially, and today, we proudly collaborate with 70+ colleges across Asia. We specialize in crafting exceptional resumes for students, empowering them to step confidently into the professional world. Seeing the success of our students and the smiles on their faces is what drives us to continuously innovate and deliver excellence. At AcoCV, every resume we create is a step towards a brighter future for those we serve.',
  'Mission': 'Our mission is simple yet impactful: to help every candidate get shortlisted. We believe that every student is unique and capable in their own way. However, many talented individuals miss out on opportunities because they lack the knowledge or expertise to build effective resumes. At AcoCV, we aim to bridge this gap by crafting resumes that truly reflect a candidate’s skills, strengths, and potential. No deserving candidate should be overlooked—and we are here to ensure that doesn’t happen.',
  'Vision': 'Our vision is to see every candidate land their dream job with the right pay and without unnecessary, idiotic competition. We strive for a future where 100% of resumes get shortlisted, enabling individuals to focus on showcasing their true potential. Beyond resumes, we aim to empower candidates for their future, equipping them with the tools and confidence to thrive in their careers. At AcoCV, we’re building more than resumes—we’re shaping success stories.',
};


export default function Component() {
  const [activeTab, setActiveTab] = useState('Our Story')
  const [animatedNumbers, setAnimatedNumbers] = useState(impactData.map(() => 0)); // State for animated numbers

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedNumbers((prev) => 
        prev.map((num, index) => {
          const target = impactData[index].number;
          return num < target ? Math.min(num + Math.ceil(target / 100), target) : target; // Increment towards target
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-['Inter'] p-8">
      {/* Impact Numbers Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto mb-24"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {impactData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 text-blue-500">
                <item.icon size={32} />
              </div>
              <motion.h3 
                className="text-3xl font-bold text-gray-900 mb-2"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {animatedNumbers[index]}{/* Display animated number */}
              </motion.h3>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Education Section */}
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Images Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative grid gap-4"
          >
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Education image 1"
                width={400}
                height={300}
                className="object-cover w-full h-[300px]"
              />
            </div>
            <div className="rounded-2xl overflow-hidden ml-12">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Education image 2"
                width={400}
                height={300}
                className="object-cover w-full h-[300px]"
              />
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              We&apos;re Democratizing<br />Online Design Education
            </h2>

            {/* Tabs */}
            <div className="flex space-x-6 border-b">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-lg font-medium transition-colors relative ${
                    activeTab === tab ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <p className="text-gray-600 leading-relaxed">
                {tabContent[activeTab]}
              </p>
              <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700">
              You’re not the problem, the resume is
              </blockquote>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
'use client'

import React from 'react'
import { motion } from "framer-motion"
import { Mail, Phone, Instagram } from 'lucide-react'

export default function Component() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  }

  const iconHover = {
    scale: 1.1,
    rotate: 5,
    transition: { type: "spring", stiffness: 300 }
  }

  return (
    <div className="min-h-screen bg-blue-50/50 p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur rounded-lg shadow-lg p-6 space-y-8"
        >
          <motion.div className="space-y-4" {...fadeIn}>
            <motion.div whileHover={iconHover}>
              <Mail className="w-8 h-8 text-blue-500" />
            </motion.div>
            <h3 className="text-xl font-semibold">Send us an email</h3>
            <p className="text-gray-600">
              Our Community have supported us since day one and they mean everything
            </p>
            <p className="text-blue-600">demo@acocv.com</p>
          </motion.div>

          <motion.div className="space-y-4" {...fadeIn}>
            <motion.div whileHover={iconHover}>
              <Phone className="w-8 h-8 text-blue-500" />
            </motion.div>
            <h3 className="text-xl font-semibold">Give us a call</h3>
            <p className="text-gray-600">
              Our Community have supported us since day one and they mean everything
            </p>
            <p className="text-blue-600">+1(457984531005)</p>
          </motion.div>

          <motion.div className="space-y-4" {...fadeIn}>
            <motion.div whileHover={iconHover}>
              <Instagram className="w-8 h-8 text-blue-500" />
            </motion.div>
            <h3 className="text-xl font-semibold">Follow us on Instagram</h3>
            <p className="text-gray-600">
              Stay updated with our latest news and events
            </p>
            <p className="text-blue-600">@your_instagram_handle</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur rounded-lg shadow-lg p-6"
        >
          <motion.h2 
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Contact Us
          </motion.h2>
          
          <motion.div className="space-y-6" {...fadeIn}>
            <div className="flex items-center space-x-4">
              <Mail className="w-6 h-6 text-blue-500" />
              <p className="text-gray-800">demo@acocv.com</p>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="w-6 h-6 text-blue-500" />
              <p className="text-gray-800">+1(457984531005)</p>
            </div>
            <div className="flex items-center space-x-4">
              <Instagram className="w-6 h-6 text-blue-500" />
              <p className="text-gray-800">@your_instagram_handle</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}


'use client'

import React, { useState } from 'react'
import { motion } from "framer-motion"
import { Mail, Phone } from 'lucide-react'

const Input = ({ label, type = "text", placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium mb-2">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
    />
  </div>
)

const Textarea = ({ label, placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium mb-2">{label}</label>
    <textarea
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 min-h-[150px]"
    />
  </div>
)

const Button = ({ children }) => (
  <button
    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200 hover:shadow-lg"
  >
    {children}
  </button>
)

export default function Component() {
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevData => ({ ...prevData, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Here you would typically send the data to your backend
  }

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
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
                <Input 
                  label="Name" 
                  placeholder="Name" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </motion.div>
              <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
                <Input 
                  label="Last Name" 
                  placeholder="Last Name" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <motion.div {...fadeIn} transition={{ delay: 0.5 }}>
                <Input 
                  label="Email" 
                  type="email" 
                  placeholder="Email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </motion.div>
              <motion.div {...fadeIn} transition={{ delay: 0.6 }}>
                <Input 
                  label="Phone number" 
                  type="tel" 
                  placeholder="Phone Number" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </motion.div>
            </div>

            <motion.div {...fadeIn} transition={{ delay: 0.7 }}>
              <Textarea 
                label="Send Message" 
                placeholder="Message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button>Send Inquiry</Button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
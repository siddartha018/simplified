'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ScholarshipCalculator() {
  const [amount, setAmount] = useState('')
  const [scholarshipAmount, setScholarshipAmount] = useState('0000')
  const [finalAmount, setFinalAmount] = useState('0000')

  const calculateScholarship = () => {
    const inputAmount = parseFloat(amount) || 0
    // Example calculation - adjust the formula as needed
    const scholarship = inputAmount * 0.25 // 25% scholarship
    const final = inputAmount - scholarship

    setScholarshipAmount(scholarship.toFixed(0).padStart(4, '0'))
    setFinalAmount(final.toFixed(0).padStart(4, '0'))
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="space-y-6">
        <motion.input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-2 text-gray-700 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        />

        <motion.button
          onClick={calculateScholarship}
          className="w-full py-2 text-white font-medium rounded-md bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition-opacity"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          Calc
        </motion.button>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Total Scholarship amount</span>
            <motion.span
              key={scholarshipAmount}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-pink-500 font-medium"
            >
              {scholarshipAmount}
            </motion.span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600">Final amount</span>
            <motion.span
              key={finalAmount}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-pink-500 font-medium"
            >
              {finalAmount}
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


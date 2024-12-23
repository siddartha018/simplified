'use client'

import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function Stats() {
  const [count, setCount] = useState(0)
  const [satisfaction, setSatisfaction] = useState(0)
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1
  })

  useEffect(() => {
    let countInterval
    let satisfactionInterval

    if (inView) {
      // Start with random values
      setCount(Math.floor(Math.random() * 15000))
      setSatisfaction(Math.floor(Math.random() * 100))

      countInterval = setInterval(() => {
        setCount(prevCount => {
          const targetCount = 10000
          const diff = targetCount - prevCount
          const step = Math.ceil(Math.abs(diff) * 0.1) // Take 10% steps
          
          if (Math.abs(diff) < 10) return targetCount
          return prevCount + (diff > 0 ? step : -step)
        })
      }, 50)

      satisfactionInterval = setInterval(() => {
        setSatisfaction(prevSatisfaction => {
          const targetSatisfaction = 100
          const diff = targetSatisfaction - prevSatisfaction
          const step = Math.ceil(Math.abs(diff) * 0.1) // Take 10% steps
          
          if (Math.abs(diff) < 1) return targetSatisfaction
          return prevSatisfaction + (diff > 0 ? step : -step)
        })
      }, 50)
    }

    return () => {
      clearInterval(countInterval)
      clearInterval(satisfactionInterval)
    }
  }, [inView])

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl font-bold mb-2">
              Trusted by
              <br />
              <motion.span 
                className="text-6xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                initial={{ rotate: -180, opacity: 0 }}
                animate={inView ? { rotate: 0, opacity: 1 } : { rotate: -180, opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
              >
                {count.toLocaleString()}
              </motion.span>
            </h2>
            <p className="text-gray-600">Happy candidates across Asia</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl font-bold mb-2">
              Having offered
              <br />
              <motion.span 
                className="text-6xl bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent"
                initial={{ scale: 2, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 2, opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.4 }}
              >
                {satisfaction}%
              </motion.span>
            </h2>
            <p className="text-gray-600">Satisfactory services to everyone</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

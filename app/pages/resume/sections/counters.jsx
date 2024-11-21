"use client"

import React, { useState, useEffect, useRef } from 'react'
import { FileText, Users, Star, Award } from 'lucide-react'

const CounterItem = ({ icon: Icon, endValue, suffix, label }) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 2000
          const steps = 60
          const stepValue = endValue / steps
          let currentStep = 0

          const timer = setInterval(() => {
            currentStep++
            setCount(Math.min(Math.floor(stepValue * currentStep), endValue))
            if (currentStep === steps) {
              clearInterval(timer)
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.5 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    const currentRef = countRef.current;
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [endValue])

  return (
    <div className="flex flex-col items-center text-white" ref={countRef}>
      <Icon className="w-8 h-8 mb-2" />
      <div className="text-3xl font-bold">
        {count}
        {suffix}
      </div>
      <div className="text-sm mt-1">{label}</div>
    </div>
  )
}

export default function Counters() {
  const stats = [
    { icon: FileText, value: 1000, suffix: '+', label: "Resume's" },
    { icon: Users, value: 92, suffix: 'k', label: 'Customer' },
    { icon: Star, value: 5, suffix: 'k', label: 'Positive Rating' },
    { icon: Award, value: 20, suffix: '+', label: 'Award Winning' },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-blue-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Counters</h2>
        <div className="bg-blue-400 rounded-xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <CounterItem
                key={index}
                icon={stat.icon}
                endValue={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
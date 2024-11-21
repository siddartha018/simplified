"use client"

import React, { useState, useEffect, useRef } from 'react'
import { MousePointerClick, Package, TrendingUp } from 'lucide-react'

export default function WorkProcess() {
  const [visibleSections, setVisibleSections] = useState([])
  const processRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleSections(prev => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.5 }
    )

    const sections = processRef.current?.querySelectorAll('.process-step')
    sections?.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      icon: MousePointerClick,
      title: "Subscribe",
      description: "Select your plan that fits your needs, get access to Trello board within 24 hours, and start listing your requests."
    },
    {
      icon: Package,
      title: "Receive",
      description: "Start receiving your designs within 2-3 business days, or even sooner for smaller tasks. Yes, it can be that fast"
    },
    {
      icon: TrendingUp,
      title: "Continue",
      description: "Approve designs or request revisions; we're not done until you're thrilled. Your satisfaction is our commitment."
    }
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 rounded-full text-sm font-medium text-blue-800 mb-4">
            Work Process
          </span>
          <h2 className="text-4xl font-bold mb-4">We Design You Grow</h2>
          <p className="text-gray-600">Our Process is as simple as possible.</p>
        </div>

        <div ref={processRef} className="relative">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                data-index={index}
                className={`process-step relative transition-all duration-700 transform ${
                  visibleSections.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 mb-6 rounded-full bg-white shadow-lg flex items-center justify-center relative z-10">
                    <step.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
"use client"

import { motion } from "framer-motion"
import { ArrowRight } from 'lucide-react'

const PricingCard = ({ title, description, price, originalPrice, features, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-2xl bg-blue-50 p-6 flex flex-col gap-4"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-gray-600">{description}</p>
      </div>

      <div className="space-y-1">
        {originalPrice && (
          <div className="text-sm text-gray-500">
            ${originalPrice}
          </div>
        )}
        <div className="text-3xl font-bold">
          {price === 0 ? "Customer Pricing" : `$${price}`}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center justify-between px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 text-white font-medium"
      >
        Grab Now
        <ArrowRight className="w-5 h-5" />
      </motion.button>

      <div className="space-y-3 mt-2">
        <p className="font-medium">Plan Includes:</p>
        <ul className="space-y-2">
          {features.map((feature, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + i * 0.1 }}
              className="flex items-center gap-2 text-sm"
            >
              <span className="w-1 h-1 bg-gray-400 rounded-full" />
              {feature}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

const PricingSection = () => {
  const commonFeatures = [
    "1 user seat",
    "1 Brand Voice", 
    "Access to Jasper Chat",
    "Access to SEO mode",
    "Use AI everywhere with browser extension"
  ]

  const plans = [
    {
      title: "Fresher",
      description: "create & improve your content everywhere you work online",
      price: 0,
      features: commonFeatures
    },
    {
      title: "Experience", 
      description: "create & improve your content everywhere you work online",
      price: 99,
      originalPrice: 150,
      features: commonFeatures
    },
    {
      title: "Entrprise",
      description: "create & improve your content everywhere you work online", 
      price: 150,
      originalPrice: 200,
      features: commonFeatures
    }
  ]

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <PricingCard 
            key={plan.title}
            {...plan}
            index={index}
          />
        ))}
      </div>
    </div>
  )
}

export default PricingSection


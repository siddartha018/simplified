'use client'

import { useState } from 'react'
import { Monitor, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const features = [
  {
    title: "360 Health Monitoring",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "Our 360 Health Monitoring system provides a comprehensive view of your health. It integrates data from various sources including wearables, medical devices, and manual inputs to give you a complete picture of your well-being."
  },
  {
    title: "Instant ECG",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "With our Instant ECG feature, you can perform an electrocardiogram anytime, anywhere. The results are analyzed in real-time and can be shared instantly with your healthcare provider."
  },
  {
    title: "Telemedicine",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "Our Telemedicine feature connects you with healthcare professionals remotely. You can have video consultations, share your health data, and receive prescriptions without leaving your home."
  },
  {
    title: "Data Analytics",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "Our advanced Data Analytics tools process your health data to provide insights and trends. This helps in early detection of potential health issues and assists in creating personalized health plans."
  },
  {
    title: "AI Implementation",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "We use cutting-edge AI algorithms to analyze your health data. This helps in predicting potential health risks, suggesting lifestyle changes, and even assisting doctors in diagnoses."
  },
  {
    title: "Cloud Connectivity",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "All your health data is securely stored in the cloud. This ensures that your information is always accessible, backed up, and can be easily shared with healthcare providers when needed."
  },
  {
    title: "Smart Reports",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "Our Smart Reports feature provides easy-to-understand summaries of your health data. These reports highlight key metrics, trends, and suggestions for improving your health."
  },
  {
    title: "Patient App",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "Our user-friendly Patient App puts all these features at your fingertips. You can track your health, schedule appointments, view reports, and communicate with healthcare providers all from one convenient application."
  },
  {
    title: "ABDM Integration",
    description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results.",
    longDescription: "We are fully integrated with the Ayushman Bharat Digital Mission platform. This allows for seamless sharing of your health records across different healthcare providers and ensures you receive consistent care wherever you go."
  }
]

const Popup = ({ feature, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold">{feature.title}</h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X className="w-6 h-6" />
        </button>
      </div>
      <p className="text-gray-600">{feature.longDescription}</p>
    </motion.div>
  </motion.div>
)

export default function Component() {
  const [selectedFeature, setSelectedFeature] = useState(null)

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
              onClick={() => setSelectedFeature(feature)}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedFeature && (
          <Popup
            feature={selectedFeature}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}


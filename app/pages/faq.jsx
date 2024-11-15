'use client'

import React from 'react'
import { motion } from 'framer-motion'
import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    id: 'item-1',
    question: "What can I learn from Ocera?",
    answer: "Ocera offers a wide range of courses including web development, design, marketing, and business. Our curriculum is constantly updated to match industry demands and ensure you're learning the most relevant skills."
  },
  {
    id: 'item-2',
    question: "What happens after my trial is over?",
    answer: "After your trial period ends, you can choose to continue with a paid membership to maintain access to all courses and features. We offer flexible payment plans to suit your needs."
  },
  {
    id: 'item-3',
    question: "What is included in my Ocera membership?",
    answer: "Your Ocera membership includes access to all courses, project files, community forums, live workshops, and personalized learning paths. You'll also receive certificates upon course completion."
  },
  {
    id: 'item-4',
    question: "How do I get help when I have a question?",
    answer: "You can reach out to our support team through the help center, community forums, or direct messaging. Our instructors and community members are always ready to help."
  },
  {
    id: 'item-5',
    question: "How will I be kept informed of my progress?",
    answer: "We provide regular updates through email notifications and your personal dashboard. You can track your progress, upcoming sessions, and any important announcements in real-time."
  }
]

const AccordionItem = React.forwardRef(({ faq, ...props }, forwardedRef) => {
  return (
    <Accordion.Item
      value={faq.id}
      className="mb-4"
      {...props}
      ref={forwardedRef}
    >
      <Accordion.Header>
        <Accordion.Trigger className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 rounded-2xl text-left transition-colors">
          <span className="text-xl text-gray-900 font-medium">{faq.question}</span>
          <ChevronDown
            className="w-6 h-6 text-gray-900 transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)]"
            aria-hidden
          />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content asChild>
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          className="overflow-hidden"
        >
          <div className="p-6 pt-4">
            <p className="text-gray-600">{faq.answer}</p>
          </div>
        </motion.div>
      </Accordion.Content>
    </Accordion.Item>
  )
})

AccordionItem.displayName = 'AccordionItem'

export default function FAQSection() {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Decorative star */}
          <div className="absolute -top-24 -left-24">
            <svg
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M32 0L40.4 23.6L64 32L40.4 40.4L32 64L23.6 40.4L0 32L23.6 23.6L32 0Z"
                fill="#4ade80"
              />
            </svg>
          </div>

          {/* FAQ Badge */}
          <div className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-800 font-medium text-sm mb-6">
            FAQ
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            Frequently
            <br />
            Asked Questions
          </h2>

          {/* FAQ List */}
          <Accordion.Root
            type="single"
            collapsible
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} faq={faq} />
            ))}
          </Accordion.Root>
        </div>
      </div>
    </div>
  )
}

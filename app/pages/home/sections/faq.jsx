'use client'

import React from 'react'
import { motion } from 'framer-motion'
import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    id: 'item-1',
    question: "What makes AcoCV different from other resume services?",
    answer: "Unlike other brands, we don’t just hand you tools and leave you to figure things out. Let’s face it—building a resume without understanding HR psychology, ATS systems, or recruiter expectations is like driving blindfolded. If creating a resume was that simple, you could have done it on any website. But would it land you a high-paying job? Probably not. At AcoCV, we combine expert insights, cutting-edge AI, and HR-approved techniques to create resumes that not only get shortlisted but also make a lasting impression. Your success is our priority."
  },
  {
    id: 'item-2',
    question: "Are your resumes ATS-friendly? How do you ensure this?",
    answer: "Absolutely! We are pioneers in creating ATS-friendly resumes tailored to specific job profiles. Our process includes the use of precise, job-specific keywords that align with industry standards and recruiter expectations. What sets us apart is our innovative live ATS score checker—a feature unique to AcoCV. As our experts craft your resume, the live score ensures every detail is optimized for ATS compliance, giving your resume a competitive edge in automated screenings. With AcoCV, your resume is guaranteed to make it through the toughest filters."
  },
  {
    id: 'item-3',
    question: "How long does it take to get my resume?",
    answer: "It typically takes at least 3 working days to deliver your resume. This is because we invest significant time in ensuring perfection. Our process involves spending around 2 hours drafting a tailored resume that highlights your unique strengths. Once the draft is ready, we validate all the details with you for accuracy. Finally, an industry-expert HR reviews and fine-tunes the resume, ensuring it’s polished, professional, and primed for success. Quality takes time, and we make every second count for your career!"
  },
  {
    id: 'item-4',
    question: "Can I get my resume reviewed and edited later?",
    answer: "Yes, absolutely! At AcoCV, we offer lifetime support for resume updates and edits. Whether it's adding new achievements, updating skills, or tailoring your resume for a specific role, our dedicated support team is here to assist you anytime in the future. Your career evolves, and so should your resume—and we ensure it's always up to date and ready to impress."
  },
  {
    id: 'item-5',
    question: "Do you provide services for professionals as well as freshers?",
    answer: "Yes, we cater to both professionals and freshers, with services tailored to meet their unique needs. For freshers, we focus on showcasing academic achievements, internships, and relevant skills to help them make a strong entry into the job market. For professionals, we highlight career progression, key accomplishments, and expertise to position them for their next big opportunity. Whatever your career stage, AcoCV ensures your resume is optimized for success."
  }
];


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
                fill="purple"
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

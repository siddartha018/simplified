'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Refund Policy</h1>
          <p className="text-gray-600 mt-2">
            AcoCV / Simplified&apos;s Commitment to Customer Satisfaction
          </p>
        </div>

        <div className="space-y-6">
          <p className="text-lg text-gray-700">
            AcoCV / Simplified believes in helping its customers as far as possible, and has therefore a liberal cancellation policy.
          </p>

          <div>
            <h2 className="text-xl font-semibold mb-3">Policy Guidelines:</h2>
            <ul className="space-y-4 list-none pl-0">
              {[
                {
                  title: "Cancellation Requests",
                  content: "Cancellations will be considered only if the request is made immediately after placing the order. If the order has already been processed and the service delivery has begun, the cancellation may not be possible."
                },
                {
                  title: "Non-Cancellable Services",
                  content: "As our services include resume writing, problem solving, and assignment solving, once work has commenced on your request, cancellations may not be accepted. Refunds or revisions can be considered if the service provided does not meet the agreed-upon quality standards."
                },
                {
                  title: "Error in content",
                  content: "If you believe the service delivered is not as expected or contains errors, please contact support@simplifiedschool.online within the same day of service delivery. We will review your concern and determine if a refund or revision is appropriate."
                },
                {
                  title: "Refund Processing",
                  content: "In cases where refunds are approved, please allow 6-8 business days for the refund to be processed."
                }
              ].map((item, index) => (
                <li key={index} className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.content}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start space-x-2 bg-blue-50 p-4 rounded-lg">
            <AlertCircle className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
            <p className="text-blue-700">
              This policy aims to balance our commitment to quality with the need for operational efficiency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RefundPolicy;

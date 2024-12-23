'use client';

import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const skills = [
  { name: 'AcoCV', percentage: 98, color: 'from-[#ff6b6b] to-[#ff8787]' },
  { name: 'Graphic Design Tool', percentage: 30, color: 'from-[#4dabf7] to-[#74c0fc]' },
  { name: 'Word', percentage: 10, color: 'from-[#37b24d] to-[#40c057]' },
];

const colleges = Array(8).fill('/placeholder.svg?height=80&width=80');

export default function AgencyLanding() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false, // Changed to false to allow re-animation
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  return (
    <div className="min-h-screen bg-[#e6f0ff] p-6 md:p-12 font-sans" ref={ref}>
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Creative Approach Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-2 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
        >
          <Lightbulb className="w-5 h-5 text-blue-500" />
          <span className="text-blue-500 font-semibold">CREATIVE APPROACH</span>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          className="space-y-6 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#333333]">
          Shortlisting rate
          </h1>
          <p className="text-[#666666] text-lg">
          When it comes to landing your dream job, your resume is your golden ticket—and we ensure it shines brighter than the rest. Unlike generic templates from a Graphic Design Tool or plain resumes made in Word, our personalized, ATS-friendly resumes have a 98% shortlisting success rate. Crafted by industry experts, backed by AI, and reviewed by HR specialists, our resumes are tailored to your unique skills and career goals. 
With AcoCV, you don’t just apply for jobs—you get them.
.
          </p>
        </motion.div>

        {/* Skills Section */}
        <div className="space-y-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={controls}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-between text-sm font-medium text-[#333333]">
                <span>{skill.name}</span>
                <span>{skill.percentage}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  initial={{ width: 0 }}
                  animate={controls}
                  variants={{
                    hidden: { width: 0 },
                    visible: { width: `${skill.percentage}%` },
                  }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        
      </div>
    </div>
  );
}


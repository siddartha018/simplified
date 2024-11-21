'use client'

import { useState } from "react"
import Image from "next/image"
const testimonials = [
  [
    {
      name: "Jussica Davis",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "An exceptional learning environment with top-notch faculty &endless opportunities for growth.",
    },
    {
      name: "Sarah Mitchell",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "The university offers excellent academic programs, great facilities, supportive professors who truly care about students.",
    },
    {
      name: "Megan Wong",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "Exceptional academic support and an inspiring environment that helps students reach their fullest potential.",
    },
  ],
  [
    {
      name: "Alex Thompson",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "The online platform is intuitive and the course content is comprehensive and well-structured.",
    },
    {
      name: "Emma Parker",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "Flexible learning schedule and interactive sessions make it easy to balance studies with other commitments.",
    },
    {
      name: "James Wilson",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "The practical assignments and real-world projects helped me develop valuable industry skills.",
    },
  ],
  [
    {
      name: "Sofia Rodriguez",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "Outstanding support from faculty and peers creates a collaborative learning environment.",
    },
    {
      name: "David Chen",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "The diversity of courses and specializations helped me find my perfect career path.",
    },
    {
      name: "Lisa Kumar",
      role: "Student",
      image: "/placeholder.svg?height=80&width=80",
      quote: "Innovative teaching methods and cutting-edge technology enhance the learning experience.",
    },
  ],
]

export default function Component() {
  const [currentSet, setCurrentSet] = useState(0)

  const nextSet = () => {
    setCurrentSet((prev) => (prev + 1) % testimonials.length)
  }

  const previousSet = () => {
    setCurrentSet((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Our Testimonial</h2>
        <p className="text-xl text-gray-600">
          What Student Say About Our Online Education Course
        </p>
      </div>

      <div className="relative">
        <div className="flex justify-center items-center gap-6">
          <button
            onClick={previousSet}
            className="absolute left-0 lg:-left-12 z-10 w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center"
            aria-label="Previous testimonials"
          >
            <span className="sr-only">Previous</span>
            ←
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {testimonials[currentSet].map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`relative p-6 rounded-lg shadow-md ${
                  index === 1 ? "bg-blue-50" : "bg-white"
                }`}
              >
                <div className="absolute top-4 left-4 text-4xl text-blue-200">&ldquo;</div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                    <Image
                      src={testimonial.image}
                      alt=""
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <p className="text-gray-600 mb-2">{testimonial.role}</p>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 fill-blue-500 text-blue-500"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 relative">
                    {testimonial.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={nextSet}
            className="absolute right-0 lg:-right-12 z-10 w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center"
            aria-label="Next testimonials"
          >
            <span className="sr-only">Next</span>
            →
          </button>
        </div>
      </div>
    </div>
  )
}
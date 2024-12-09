import { Search } from 'lucide-react'
import Image from "next/image"

export default function Component() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-blue-100 py-12 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Logo */}
        <div className="mb-6">
          <div className="text-blue-500 w-10 h-10">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.645 9.355L24 12L14.645 14.645L12 24L9.355 14.645L0 12L9.355 9.355L12 0Z" />
            </svg>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-center text-gray-800 mb-8 max-w-3xl mx-auto text-sm">
          Create and sell online courses, build vibrant communities, and monetize
          memberships - all on a single, scalable platform.
        </p>
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-6xl font-extrabold tracking-tight">
                Over{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 animate-gradient-x">
                  1000
                </span>
                <span className="text-pink-500 animate-bounce inline-block">+</span>
              </h1>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Resume Templates
              </h2>
            </div>

            <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
              Professional templates to help you land your dream job. Stand out from the crowd.
            </p>

            <a href="/pricing" className="inline-block">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:from-blue-600 hover:to-purple-700">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-white rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </a>
          </div>

          {/* Profile Images */}
          <div className="relative h-[300px]">
            {[
              { top: "10%", left: "20%", size: "md" },
              { top: "50%", left: "10%", size: "sm" },
              { top: "20%", right: "10%", size: "sm" },
              { bottom: "20%", left: "30%", size: "sm" },
              { bottom: "10%", right: "20%", size: "md" },
              { top: "40%", right: "25%", size: "sm" },
            ].map((position, index) => (
              <div
                key={index}
                className={`absolute ${position.size === "md" ? "w-16 h-16" : "w-12 h-12"}`}
                style={{
                  top: position.top,
                  left: position.left,
                  right: position.right,
                  bottom: position.bottom,
                }}
              >
                <Image
                  src={`/placeholder.svg?height=${position.size === "md" ? "64" : "48"}&width=${position.size === "md" ? "64" : "48"}`}
                  alt={`Profile ${index + 1}`}
                  width={position.size === "md" ? 64 : 48}
                  height={position.size === "md" ? 64 : 48}
                  className="rounded-full object-cover"
                />
              </div>
            ))}
            {/* Decorative Elements */}
            <div className="absolute w-2 h-2 bg-pink-500 rounded-full" style={{ top: "30%", right: "40%" }} />
            <div className="absolute w-1.5 h-1.5 bg-blue-500 rounded-full" style={{ bottom: "40%", right: "30%" }} />
            <div className="absolute w-3 h-3 text-pink-500" style={{ top: "20%", left: "40%" }}>★</div>
            <div className="absolute w-3 h-3 text-pink-500" style={{ bottom: "20%", right: "35%" }}>★</div>
          </div>
        </div>
      </div>
    </div>
  )
}
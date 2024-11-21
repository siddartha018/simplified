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
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold">
              Over{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-red-500 to-red-600">
                1000
              </span>
              <span className="text-red-500">+</span>
            </h1>
            <h2 className="text-4xl font-bold">Resume Templates</h2>

            {/* Search Section */}
            <div className="flex gap-2 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Service title..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select className="w-[140px] border border-gray-300 rounded-md px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">All category</option>
                <option value="professional">Professional</option>
                <option value="creative">Creative</option>
                <option value="simple">Simple</option>
              </select>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                Search
              </button>
            </div>

            <p className="text-base font-medium">Popular Resumes</p>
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
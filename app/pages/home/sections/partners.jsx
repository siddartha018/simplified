import Image from "next/image"

const slideAnimation = `
  @keyframes slide {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
`;

export default function Partner() {
  const companies = [
    {
      name: "Google",
      logo: "https://example.com/path/to/google-logo.png",
      className: "w-40"
    },
    {
      name: "HCL",
      logo: "/placeholder.svg?height=40&width=120",
      className: "w-32"
    },
    {
      name: "TCS",
      logo: "/placeholder.svg?height=40&width=140",
      className: "w-36"
    },
    {
      name: "Wipro",
      logo: "/placeholder.svg?height=40&width=140",
      className: "w-36"
    },
    {
      name: "TATA Power",
      logo: "/placeholder.svg?height=40&width=120",
      className: "w-32"
    },
    {
      name: "CNI",
      logo: "/placeholder.svg?height=40&width=120",
      className: "w-32"
    },
    {
      name: "Toyota",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Adani Renewables",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "BYD",
      logo: "/placeholder.svg?height=40&width=120",
      className: "w-32"
    },
    {
      name: "Toyota",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Capgemini",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Tesla",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Flipkart",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Adobe",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    },
    {
      name: "Bharat Petroleum",
      logo: "/placeholder.svg?height=40&width=160",
      className: "w-40"
    }
  ];
  

  return (
    <section className="py-16 px-4 overflow-hidden">
      <style>{slideAnimation}</style>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
         Loved by Interviewers at 
        </h2>
        <div className="relative w-full">
          <div 
            className="flex items-center justify-around absolute left-0 animate-slide"
            style={{
              width: '200%',
              animation: 'slide 30s linear infinite',
            }}
          >
            {[...companies, ...companies].map((company, index) => (
              <div key={`${company.name}-${index}`} className="flex items-center mx-8">
                <Image
                  src={company.logo}
                  alt={`${company.name} logo`}
                  width={160}
                  height={40}
                  className={`${company.className} h-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-200 grayscale-[0.5] hover:grayscale-0`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
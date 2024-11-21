import { Monitor } from 'lucide-react'

export default function Component() {
  const features = [
    {
      title: "360 Health Monitoring",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Instant ECG",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Telemedicine",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Data Analytics",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "AI Implementation",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Cloud Connectivity",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Smart Reports",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Patient App",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "ABDM Integration",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    },
    {
      title: "Patient App",
      description: "The Ayushman Bharat Digital Mission platform makes it possible for users to easily share their Medical Checkup ATM test results."
    }
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
import { useInView } from "react-intersection-observer"

export default function Services() {
  const services = [
    {
      title: "Property Management",
      text: "Sample text. Click to select the Text Element.",
      icon: "🏠",
    },
    {
      title: "Mortgage Services",
      text: "Sample text. Click to select the Text Element.",
      icon: "💰",
    },
    {
      title: "Currency Services",
      text: "Sample text. Click to select the Text Element.",
      icon: "💱",
    },
  ]

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section
      id="services"
      className="py-24 bg-[#f5f6fb] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* WRAPPER */}
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* TITLE */}
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Let’s Find The Right Selling Option
          </h2>

          {/* SERVICES LIST */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition"
              >
                {/* ICON */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-indigo-100 text-2xl mb-6">
                  {item.icon}
                </div>

                {/* TEXT */}
                <h5 className="font-semibold text-lg text-gray-900">
                  {item.title}
                </h5>
                <p className="mt-3 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

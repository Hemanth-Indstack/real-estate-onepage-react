export default function Properties() {
  const properties = [
    {
      price: "$250",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
    },
    {
      price: "$550",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
    },
    {
      price: "$350",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    },
    {
      price: "$2500",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg",
    },
    {
      price: "$1450",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
    },
    {
      price: "$150",
      text: "Sample text click to select",
      img: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    },
  ]

  return (
    <section
      id="properties"
      className="py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Properties For Rent
            </h2>
            <p className="text-gray-500 mt-2">
              Image from Freepik
            </p>
          </div>

          <button className="mt-4 md:mt-0 px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition">
            View More
          </button>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden"
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="bg-white rounded-xl px-4 py-3 shadow-md">
                  <h5 className="font-semibold text-gray-900">
                    {item.price}
                  </h5>
                  <p className="text-sm text-gray-500">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

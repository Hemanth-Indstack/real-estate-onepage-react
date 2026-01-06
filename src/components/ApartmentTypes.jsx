export default function ApartmentTypes() {
  const apartments = [
    {
      title: "Office",
      img: "https://assets.nicepagecdn.com/11a8ddce/4460241/images/pexels-photo-532568.jpeg",
    },
    {
      title: "House",
      img: "https://assets.nicepagecdn.com/11a8ddce/4460241/images/house-isolated-field1.jpg",
    },
    {
      title: "Apartments",
      img: "https://assets.nicepagecdn.com/11a8ddce/4460241/images/low-angle-shot-facade-white-modern-building-blue-clear-sky.jpg",
    },
  ]

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Explore Apartment Types
            </h2>
            <p className="mt-2 text-gray-500">
              Image from Freepik
            </p>
          </div>

          <button className="mt-4 md:mt-0 px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition">
            View More
          </button>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {apartments.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#f5f6fb]
                rounded-2xl
                p-4
                transition
                hover:-translate-y-2
                hover:shadow-lg
              "
            >
              {/* IMAGE */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[240px] object-cover rounded-2xl"
              />

              {/* TITLE */}
              <h5 className="mt-6 text-center font-semibold text-gray-900">
                {item.title}
              </h5>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

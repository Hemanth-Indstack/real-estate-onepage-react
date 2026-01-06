import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"

const cities = [
  {
    name: "Paris",
    count: "10 Property",
    img: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg",
  },
  {
    name: "New York",
    count: "40 Property",
    img: "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg",
  },
  {
    name: "Los Angeles",
    count: "34 Property",
    img: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
  },
  {
    name: "Chicago",
    count: "20 Property",
    img: "https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg",
  },
  {
    name: "Verona",
    count: "60 Property",
    img: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg",
  },
  {
    name: "Tokyo",
    count: "56 Property",
    img: "https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg",
  },
]

export default function CitySlider() {
  return (
    <section className="py-20 bg-[#f5f6fb]">
      <div className="max-w-7xl mx-auto px-6">

        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {cities.map((city, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center">

                {/* IMAGE */}
                <div className="w-32 h-32 rounded-full overflow-hidden">
                  <img
                    src={city.img}
                    alt={city.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                {/* TEXT */}
                <h5 className="mt-4 font-semibold text-gray-900">
                  {city.name}
                </h5>
                <p className="text-sm text-gray-500">
                  {city.count}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}

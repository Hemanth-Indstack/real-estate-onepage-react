import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"

import "swiper/css"
import "swiper/css/effect-fade"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Celia Almeda",
      text:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus.",
    },
    {
      name: "Frank Kinney",
      text:
        "Proin sed libero enim sed faucibus turpis. Ut sem nulla pharetra diam sit amet nisl.",
    },
  ]

  return (
    <section className="py-24 bg-[#f5f6fb]">
      <div className="max-w-5xl mx-auto px-6">

        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 4000 }}
          loop
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-2xl p-10 text-center shadow-sm">

                {/* QUOTE ICON */}
                <div className="text-4xl text-gray-400 mb-6">❝</div>

                {/* TEXT */}
                <p className="text-gray-700 leading-relaxed">
                  {item.text}
                </p>

                {/* NAME */}
                <h5 className="mt-6 font-semibold text-gray-900">
                  {item.name}
                </h5>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}

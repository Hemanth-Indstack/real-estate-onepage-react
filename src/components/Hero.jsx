import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-24 px-4 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="
            bg-[url('https://assets.nicepagecdn.com/11a8ddce/4460241/images/pexels-photo-532568.jpeg')]
            bg-cover bg-center
            rounded-[50px]
            min-h-[80vh]
            flex items-center
          "
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-[40px] p-10 md:p-16 max-w-xl ml-6 md:ml-16">

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Easy Way to Find a <br /> Perfect Property
            </h1>

            <p className="mt-4 text-gray-600">
              Sample text. Click to select the Text Element.
            </p>

            <form className="mt-6 flex gap-3">
              <input
                type="email"
                placeholder="Enter a valid email address"
                className="
                  flex-1
                  px-5 py-3
                  rounded-full
                  border border-gray-300
                  focus:outline-none
                  focus:ring-2
                  focus:ring-black
                "
              />

              <button
                type="submit"
                className="
                  bg-black
                  text-white
                  px-6
                  rounded-full
                  hover:bg-gray-800
                  transition
                "
              >
                Submit
              </button>
            </form>

          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Only sections that really exist
  const menuItems = [
    { label: "Home", id: "home" },
    { label: "Properties", id: "properties" },
    { label: "Services", id: "services" },
   ,
    { label: "Contact", id: "contact" },
  ]

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
    setOpen(false)
  }

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

          {/* LOGO */}
          <h1
            onClick={() => handleScroll("home")}
            className="text-xl font-bold text-gray-900 cursor-pointer"
          >
            RealEstate
          </h1>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex gap-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleScroll(item.id)}
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* MOBILE HAMBURGER */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden flex flex-col gap-1"
          >
            <span className="w-6 h-[2px] bg-gray-800" />
            <span className="w-6 h-[2px] bg-gray-800" />
            <span className="w-6 h-[2px] bg-gray-800" />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* SLIDE MENU */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-64 h-full bg-white z-50 p-6"
            >
              <button
                onClick={() => setOpen(false)}
                className="mb-8 text-gray-600"
              >
                ✕ Close
              </button>

              <ul className="flex flex-col gap-6">
                {menuItems.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => handleScroll(item.id)}
                      className="text-gray-800 text-lg hover:text-indigo-600 transition"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

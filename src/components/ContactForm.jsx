import { useState } from "react"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Form submitted (UI only)")
  }

  return (
    <section
      id="contact"
      className="py-24 bg-[#f5f6fb] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-6">

        {/* HEADER */}
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Get Your Dream House
        </h2>
        <p className="mt-3 text-center text-gray-600">
          Sample text. Click to select the Text Element.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 bg-white rounded-2xl p-8 md:p-10 shadow-sm space-y-6"
        >
          {/* NAME */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="
                w-full
                px-5 py-3
                rounded-full
                border border-gray-300
                focus:outline-none
                focus:ring-2
                focus:ring-black
              "
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter a valid email address"
              value={form.email}
              onChange={handleChange}
              required
              className="
                w-full
                px-5 py-3
                rounded-full
                border border-gray-300
                focus:outline-none
                focus:ring-2
                focus:ring-black
              "
            />
          </div>

          {/* SUBMIT */}
          <div>
            <button
              type="submit"
              className="
                w-full
                bg-black
                text-white
                py-3
                rounded-full
                hover:bg-gray-800
                transition
              "
            >
              Submit
            </button>
          </div>
        </form>

      </div>
    </section>
  )
}

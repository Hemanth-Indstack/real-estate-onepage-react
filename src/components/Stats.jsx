import { useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const duration = 2000
    const increment = Math.ceil(end / (duration / 20))

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 20)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <h2
      ref={ref}
      className="text-4xl md:text-5xl font-bold text-gray-900"
    >
      {count}
      {suffix}
    </h2>
  )
}

export default function Stats() {
  return (
    <section className="py-24 bg-[#e8ebf8]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10 text-center">

          {/* STAT 1 */}
          <div>
            <Counter value={20} suffix="k" />
            <p className="mt-2 text-gray-600">
              Award Winning
            </p>
          </div>

          {/* STAT 2 */}
          <div>
            <Counter value={14} suffix="k" />
            <p className="mt-2 text-gray-600">
              Property Ready
            </p>
          </div>

          {/* STAT 3 */}
          <div>
            <Counter value={2} suffix="m" />
            <p className="mt-2 text-gray-600">
              Happy Customer
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

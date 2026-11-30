
import { useEffect, useRef, useState } from 'react'
import {
  Users,
  Smile,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react'

function useCounter(target, shouldAnimate, duration = 1800) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldAnimate) return

    let startTime = null
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      )

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 3)

      setCount(Math.floor(easedProgress * target))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [target, shouldAnimate, duration])

  return count
}

export default function TrustStats() {
  const sectionRef = useRef(null)
  const [hasUserScrolled, setHasUserScrolled] = useState(false)
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false)

  useEffect(() => {
    const markAsScrolled = () => setHasUserScrolled(true)
    const markAsScrolledWithKeyboard = (event) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        markAsScrolled()
      }
    }

    window.addEventListener('wheel', markAsScrolled, { passive: true })
    window.addEventListener('touchmove', markAsScrolled, { passive: true })
    window.addEventListener('keydown', markAsScrolledWithKeyboard)

    return () => {
      window.removeEventListener('wheel', markAsScrolled)
      window.removeEventListener('touchmove', markAsScrolled)
      window.removeEventListener('keydown', markAsScrolledWithKeyboard)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || hasEnteredViewport || !hasUserScrolled) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEnteredViewport(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [hasEnteredViewport, hasUserScrolled])

  const customers = useCounter(1000, hasEnteredViewport)
  const satisfaction = useCounter(95, hasEnteredViewport)

  const stats = [
    {
      icon: Users,
      value: `${customers.toLocaleString('en-IN')}+`,
      label: 'Happy Customers',
      description: 'Customers served with care',
    },
    {
      icon: Smile,
      value: `${satisfaction}%`,
      label: 'Customer Satisfaction',
      description: 'Focused on quality service',
    },
    {
      icon: Lightbulb,
      value: 'Here to Help',
      label: 'Personalized Guidance',
      description: 'Helpful advice from choosing a device to getting it set up.',
    },
    {
      icon: ShieldCheck,
      value: 'All-in-One',
      label: 'Computer Solutions',
      description: 'Products, repairs and CCTV services',
    },
  ]

  return (
    <section ref={sectionRef} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            Why Customers Choose Us
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
            Trusted Technology.
            <span className="block text-red-600">
              Thoughtful Service.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            At SD Computers, we believe in building lasting
            relationships through dependable products,
            professional services and customer support.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-900 transition group-hover:bg-red-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <div className="mt-5 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
                  {stat.value}
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-800">
                  {stat.label}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}


import { useEffect, useState } from 'react'
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react'
import { getWhatsAppLink } from '../utils/whatsapp'

const slides = [
  
  {
    image: '/images/hero-desktop.png',
    title: 'Desktop Computers',
    description: 'Complete desktop and workstation solutions',
    alt: 'Modern desktop computer workstation',
  },
  {
    image: '/images/hero-laptops.png',
    title: 'Laptops & Accessories',
    description: 'New and refurbished computer products',
    alt: 'Laptop and desktop computer collection',
  },
  {
    image: '/images/hero-cctv.png',
    title: 'CCTV & Security Solutions',
    description: 'CP PLUS cameras and installation',
    alt: 'CCTV surveillance cameras and monitoring equipment',
  },
  {
    image: '/images/hero-lab.jpeg',
    title: 'Computer Lab Setup',
    description: 'Solutions for schools and institutions',
    alt: 'Professional computer laboratory',
  },
  {
    image: '/images/hero-repair.png',
    title: 'Laptop & Computer Repair',
    description: 'Professional repair and troubleshooting',
    alt: 'Laptop motherboard repair and servicing',
  },
  
]

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % (slides.length))
  }

  const previousSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + slides.length) % slides.length
    )
  }

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <section id="home" className="overflow-hidden bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            <ShieldCheck size={16} />
            Your Local Computer Store in Kanpur
          </span>

          {/* <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
            Technology made simple.
            <span className="block text-red-600">
              Quality you can trust.
            </span>
          </h2> */}

<h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
  Your Trusted Computer Store
  <span className="block text-red-600">
    in Kanpur
  </span>
</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Discover new and refurbished laptops, desktop computers,
            accessories, professional repair services, printer solutions
            and CP PLUS CCTV installation at SD Computers, Kidwai Nagar, Kanpur.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
            >
              Explore Products <ArrowRight size={18} />
            </a>

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTERS, I would like to enquire about your products and services.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-blue-900 px-6 py-3.5 font-bold text-blue-900 transition hover:bg-blue-50"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-600">
            <span>✓ New & Refurbished Laptops</span>
            <span>✓ Repair & CCTV Services</span>
          </div>
        </div>

        {/* RIGHT IMAGE CAROUSEL */}
        <div
          className="relative mx-auto w-full max-w-xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute -inset-5 rounded-full bg-blue-100 blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">

            {/* IMAGES */}
            <div className="relative aspect-[4/3] overflow-hidden">
              {slides.map((slide, index) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    activeIndex === index
                      ? 'z-10 opacity-100'
                      : 'z-0 opacity-0'
                  }`}
                />
              ))}

              {/* IMAGE CAPTION */}
              <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-blue-950/90 via-blue-950/40 to-transparent px-5 pb-6 pt-16 text-white sm:px-7">
                <p className="text-xl font-bold sm:text-2xl">
                  {slides[activeIndex].title}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {slides[activeIndex].description}
                </p>
              </div>

              {/* PREVIOUS BUTTON */}
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-blue-950 shadow-lg transition hover:bg-red-600 hover:text-white"
              >
                <ChevronLeft size={22} />
              </button>

              {/* NEXT BUTTON */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-blue-950 shadow-lg transition hover:bg-red-600 hover:text-white"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* BOTTOM CONTROLS */}
            <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">

              {/* PAGINATION DOTS */}
              <div className="flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={activeIndex === index ? 'true' : undefined}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? 'w-8 bg-red-600'
                        : 'w-2.5 bg-slate-300 hover:bg-blue-500'
                    }`}
                  />
                ))}
              </div>

              {/* PAUSE / PLAY */}
              <button
                type="button"
                onClick={() => setIsPaused((previous) => !previous)}
                aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
                className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-blue-950 transition hover:bg-blue-100"
              >
                {isPaused ? <Play size={15} /> : <Pause size={15} />}
                <span className="hidden sm:inline">
                  {isPaused ? 'Play' : 'Pause'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-center text-xs font-medium text-slate-500">
            Discover products and services at SD Computers
          </p>
        </div>

      </div>
    </section>
  )
}

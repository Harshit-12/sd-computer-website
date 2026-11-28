
import {
  Wrench,
  Video,
  Printer,
  GraduationCap,
  ArrowRight,
  Monitor,
} from 'lucide-react'

import { services } from '../data/services'
import { Link } from 'react-router-dom'

const icons = {
  Wrench,
  Video,
  Printer,
  GraduationCap,
  Monitor,
}

// Map each service to its dedicated page
const serviceRoutes = {
  'Laptop & Computer Repair': '/services/computer-repair',
  'CCTV Installation': '/services/cctv-installation',
  'Computer Accessories Services': '/services/computer-accessories',
  'Computer Lab Setup': '/services/computer-lab-setup',
}

export default function Services() {
  return (
    <section id="services" className="bg-blue-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <p className="font-bold uppercase tracking-widest text-red-400">
            Our Expertise
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Services You Can Count On
          </h2>

          <p className="mt-4 text-blue-100">
            Your one-stop destination for computer and security solutions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => {
            const Icon = icons[service.icon]
            const serviceUrl = serviceRoutes[service.title]

            return (
              <div
                key={service.title}
                className="rounded-2xl border border-blue-800 bg-blue-900/60 p-6 transition hover:-translate-y-1 hover:border-red-400 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-xl bg-white/10 p-3 text-red-400">
                  {Icon && <Icon size={30} />}
                </div>

                <h3 className="text-lg font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  {service.description}
                </p>

                {serviceUrl ? (
                  <Link
                    to={serviceUrl}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-300 transition hover:text-white"
                  >
                    Explore Service
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <span className="mt-5 inline-block text-sm text-red-300">
                    Page coming soon
                  </span>
                )}
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

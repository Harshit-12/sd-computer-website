
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Monitor,
  Laptop,
  Keyboard,
  Network,
  Zap,
  Settings,
  School,
  GraduationCap,
  Building2,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Wrench,
  PackageCheck,
} from 'lucide-react'

import { getWhatsAppLink, BUSINESS } from '../../utils/whatsapp'

const services = [
  {
    icon: Monitor,
    title: 'Desktop Computers',
    description:
      'Reliable desktop systems with configurations suitable for educational institutions, offices and training centres.',
  },
  {
    icon: Laptop,
    title: 'Monitors & Displays',
    description:
      'Quality monitors in different sizes to create comfortable and productive workstations.',
  },
  {
    icon: Keyboard,
    title: 'Computer Accessories',
    description:
      'Keyboards, mice, cabinets, cables and essential accessories for complete computer systems.',
  },
  {
    icon: Zap,
    title: 'UPS & Power Backup',
    description:
      'Power backup solutions to help protect systems and maintain uninterrupted computer lab operations.',
  },
  {
    icon: Network,
    title: 'Networking Solutions',
    description:
      'Networking accessories and connectivity requirements for multi-computer environments.',
  },
  {
    icon: Settings,
    title: 'Setup Assistance',
    description:
      'Assistance with workstation arrangement, equipment installation and basic system setup.',
  },
]

const institutions = [
  {
    icon: School,
    title: 'Schools',
    description:
      'Computer labs for school students, digital learning and practical computer education.',
  },
  {
    icon: GraduationCap,
    title: 'Colleges',
    description:
      'Computer systems and accessories for college laboratories and academic departments.',
  },
  {
    icon: Building2,
    title: 'Coaching & Training Centres',
    description:
      'Practical computer lab solutions for institutes, coaching centres and skill development centres.',
  },
  {
    icon: Monitor,
    title: 'Offices & Businesses',
    description:
      'Multiple desktop workstations for offices, businesses and professional environments.',
  },
]

const benefits = [
  'Customised computer configurations',
  'Budget-friendly bulk quotations',
  'Multiple desktop and monitor options',
  'Computer accessories under one roof',
  'Local business based in Kidwai Nagar, Kanpur',
  'Delivery and setup assistance as agreed',
]

const faqs = [
  {
    question: 'Do you provide computer lab setup for schools and colleges?',
    answer:
      'Yes. S.D. COMPUTERS provides computer systems, monitors, accessories and customised computer lab solutions for schools, colleges, coaching centres and other institutions in Kanpur.',
  },
  {
    question: 'Can I purchase 20, 30 or 50 computers in bulk?',
    answer:
      'Yes. You can share the number of computers required and your preferred configuration. We will help prepare a customised quotation based on your requirements and available stock.',
  },
  {
    question: 'Do you provide monitors and computer accessories?',
    answer:
      'Yes. We can provide monitors, keyboards, mice, cabinets, UPS and other essential computer accessories along with desktop systems.',
  },
  {
    question: 'Can you suggest configurations according to our budget?',
    answer:
      'Yes. Share your budget, intended usage and number of systems. We can suggest suitable configurations based on your requirements.',
  },
  {
    question: 'Do you provide computer lab setup outside Kidwai Nagar?',
    answer:
      'We serve customers across Kanpur. Contact us with your institution location and requirements to discuss delivery and setup arrangements.',
  },
]

export default function ComputerLabSetup() {
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    phone: '',
    quantity: '',
    requirement: '',
  })

  const [openFaq, setOpenFaq] = useState(0)

  // SEO metadata
  useEffect(() => {
    document.title = 'Computer Lab Setup in Kanpur | S.D. COMPUTERS'

    const description =
      'Looking for computer lab setup in Kanpur? S.D. COMPUTERS provides desktop computers, monitors, accessories and customised bulk solutions for schools, colleges, coaching centres and offices.'

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.appendChild(metaDescription)
    }

    metaDescription.setAttribute('content', description)

    return () => {
      document.title = 'S.D. COMPUTERS | Computer Solutions in Kanpur'
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `
Hello S.D. COMPUTERS!

I am interested in Computer Lab Setup.

Name: ${formData.name}
Institution: ${formData.institution}
Contact Number: ${formData.phone}
Number of Computers: ${formData.quantity}
Requirements: ${formData.requirement}

Please share a customised quotation.

Thank you.
    `

    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-blue-950">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=85"
            alt="Professional computer workstation setup"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-950/60" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300">
              <GraduationCap size={17} />
              Institutional Computer Solutions
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Complete Computer Lab Setup in{' '}
              <span className="text-red-400">Kanpur</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Build a productive computer laboratory for your school,
              college, coaching centre or office. Get desktop computers,
              monitors, accessories and customised bulk solutions from
              S.D. COMPUTERS.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#quotation"
                className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
              >
                Request a Quotation
                <ArrowRight size={18} />
              </a>

              <a
                href={getWhatsAppLink(
                  'Hello S.D. COMPUTERS, I need a quotation for computer lab setup.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 font-bold text-white transition hover:bg-white hover:text-blue-950"
              >
                <MessageCircle size={19} />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Customised Solutions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Bulk Orders
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Local Support
              </span>
            </div>
          </div>

          <div className="relative">
            <img
              src="../../../images/computer-lab.jpeg"
              alt="Educational computer classroom environment"
              className="h-[320px] w-full rounded-2xl object-cover shadow-2xl sm:h-[420px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <p className="text-sm font-semibold text-slate-500">
                Your Institutional Technology Partner
              </p>
              <p className="mt-1 text-xl font-extrabold text-blue-950">
                S.D. COMPUTERS
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Kidwai Nagar, Kanpur
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* INSTITUTIONS SECTION */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Who We Serve
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Computer Lab Solutions for Every Institution
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Whether you need a small training laboratory or multiple
              computer workstations, we help you find suitable equipment
              for your institution.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {institutions.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-red-300 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-4 text-blue-900">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* EQUIPMENT SECTION */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Our Offerings
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Everything You Need for a Computer Lab
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Source essential computer hardware and accessories for
              your complete laboratory requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-red-50 p-4 text-red-500">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/products/computer-accessories"
              className="inline-flex items-center gap-2 font-bold text-blue-900 hover:text-red-500"
            >
              Explore Computer Accessories
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <img
              src="../../../images/school-labs.jpeg"
              alt="Technology team working with computer systems"
              className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[450px]"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Why S.D. COMPUTERS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Your Reliable Partner for Computer Lab Setup in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Setting up a computer lab requires the right combination
              of hardware, accessories and budget planning. S.D. COMPUTERS
              helps institutions identify suitable computer solutions
              according to their requirements.
            </p>

            <div className="mt-7 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle
                    size={21}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span className="font-medium text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTERS, I want to discuss a computer lab project.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-6 py-3.5 font-bold text-white transition hover:bg-red-500"
            >
              Discuss Your Project
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-blue-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-red-400">
              Simple Process
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How to Get Your Computer Lab Started
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: '01',
                title: 'Share Requirements',
                description:
                  'Tell us your institution type, number of systems and budget.',
                icon: MessageCircle,
              },
              {
                number: '02',
                title: 'Get a Quotation',
                description:
                  'Receive a customised quotation based on your requirements.',
                icon: PackageCheck,
              },
              {
                number: '03',
                title: 'Finalise Equipment',
                description:
                  'Choose suitable desktop configurations and accessories.',
                icon: ShieldCheck,
              },
              {
                number: '04',
                title: 'Delivery & Setup',
                description:
                  'Coordinate delivery and setup assistance for your project.',
                icon: Wrench,
              },
            ].map((step) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500 text-white">
                    <Icon size={30} />
                  </div>

                  <p className="text-sm font-extrabold tracking-widest text-red-400">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-blue-100">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* QUOTATION FORM */}
      <section id="quotation" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Get in Touch
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Request a Computer Lab Setup Quotation
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Planning a new computer laboratory or expanding an existing
              one? Share your requirements with us. We will help you
              explore suitable computer systems and bulk purchasing options.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-950">
                  <Phone size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-950">
                    Call Us
                  </h3>
                  <a
                    href={`tel:${BUSINESS.phones[1]}`}
                    className="mt-1 block text-slate-600 hover:text-red-500"
                  >
                    {BUSINESS.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-950">
                  <MapPin size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-950">
                    Visit Our Store
                  </h3>
                  <p className="mt-1 text-slate-600">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-950">
                  <MessageCircle size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-950">
                    WhatsApp Enquiries
                  </h3>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-slate-600 hover:text-red-500"
                  >
                    Chat with S.D. COMPUTERS
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9"
          >
            <h3 className="mb-6 text-2xl font-extrabold text-blue-950">
              Tell Us Your Requirements
            </h3>

            <div className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  School / Institution / Company *
                </label>
                <input
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  placeholder="Enter institution name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Number of Computers Required *
                </label>
                <select
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select quantity</option>
                  <option value="1-5">1–5 Computers</option>
                  <option value="6-10">6–10 Computers</option>
                  <option value="11-20">11–20 Computers</option>
                  <option value="21-50">21–50 Computers</option>
                  <option value="50+">More than 50 Computers</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Additional Requirements
                </label>
                <textarea
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your budget, configuration, monitors, networking or other requirements..."
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Send Enquiry on WhatsApp
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Your enquiry will open in WhatsApp so you can review and
                send it directly to our team.
              </p>
            </div>
          </form>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              FAQs
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-blue-950 hover:bg-slate-50"
                >
                  {faq.question}

                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-red-500 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">

          <div>
            <h2 className="text-3xl font-extrabold">
              Ready to Set Up Your Computer Lab?
            </h2>
            <p className="mt-3 text-red-50">
              Contact S.D. COMPUTERS for a customised bulk quotation in Kanpur.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Hello S.D. COMPUTERS, I want a customised quotation for a computer lab.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-red-600 transition hover:bg-blue-950 hover:text-white"
          >
            <MessageCircle size={20} />
            Get a Free Quotation
          </a>

        </div>
      </section>

    </main>
  )
}


import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Printer,
  Projector,
  Monitor,
  HardDrive,
  Cpu,
  Keyboard,
  Mouse,
  CircuitBoard,
  Wrench,
  ClipboardCheck,
  Search,
  Settings,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  ChevronDown,
  PackageCheck,
  RefreshCw,
  Building2,
  School,
  BriefcaseBusiness,
  Droplets,
} from 'lucide-react'

import { getWhatsAppLink } from '../../utils/whatsapp'

const serviceItems = [
  {
    icon: Printer,
    title: 'Printer Repair & Servicing',
    description:
      'Printer troubleshooting, paper jam issues, print quality problems, connectivity issues and general printer maintenance.',
  },
  {
    icon: Droplets,
    title: 'Printer Toner Refilling',
    description:
      'Toner refilling and cartridge-related services for compatible laser printers, subject to model and cartridge availability.',
  },
  {
    icon: Projector,
    title: 'Projector Repair & Servicing',
    description:
      'Projector troubleshooting, display issues, connectivity checks, cleaning and servicing assistance.',
  },
  {
    icon: Cpu,
    title: 'Computer Components',
    description:
      'Troubleshooting and replacement assistance for compatible RAM, SSDs, hard drives, motherboards and other components.',
  },
  {
    icon: Monitor,
    title: 'Monitor & Display Services',
    description:
      'Monitor connectivity troubleshooting, display-related checks and assistance with compatible replacement options.',
  },
  {
    icon: Keyboard,
    title: 'Keyboard & Mouse',
    description:
      'Troubleshooting and replacement options for keyboards, mice and other computer peripherals.',
  },
  {
    icon: HardDrive,
    title: 'Storage & Data Devices',
    description:
      'SSD and HDD troubleshooting, storage upgrades and compatible replacement options.',
  },
  {
    icon: CircuitBoard,
    title: 'Computer Accessories',
    description:
      'Computer accessory troubleshooting, component replacement and help selecting compatible accessories.',
  },
]

const processSteps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Book a Service',
    description:
      'Contact S.D. COMPUTER and tell us about your printer, projector or computer accessory problem.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Inspection & Diagnosis',
    description:
      'We inspect the device or component and identify the issue and possible service requirements.',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'Quotation & Approval',
    description:
      'We communicate the estimated service cost and proceed after your approval.',
  },
  {
    number: '04',
    icon: Wrench,
    title: 'Repair & Servicing',
    description:
      'The agreed servicing, refilling, troubleshooting or component replacement is carried out.',
  },
  {
    number: '05',
    icon: PackageCheck,
    title: 'Testing & Handover',
    description:
      'We check the serviced device and coordinate its handover or collection.',
  },
]

const customerTypes = [
  {
    icon: School,
    title: 'Schools & Colleges',
    description:
      'Printer, projector and computer accessory support for classrooms, computer labs and academic departments.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Offices & Businesses',
    description:
      'Printer maintenance, toner refilling and computer peripheral support for everyday office operations.',
  },
  {
    icon: Building2,
    title: 'Shops & Home Users',
    description:
      'Convenient servicing and troubleshooting for personal computers, printers and other compatible devices.',
  },
]

const benefits = [
  'Printer troubleshooting and maintenance',
  'Toner refilling for compatible cartridges',
  'Projector servicing and troubleshooting',
  'Computer component diagnosis',
  'Compatible replacement accessories',
  'Repair quotation before proceeding',
  'Local service support in Kanpur',
  'Solutions for homes, offices and institutions',
]

const faqs = [
  {
    question: 'Do you provide printer repair and servicing in Kanpur?',
    answer:
      'Yes. S.D. COMPUTER provides printer troubleshooting and servicing assistance. Contact us with your printer brand and model to discuss the issue and service availability.',
  },
  {
    question: 'Do you provide laser printer toner refilling?',
    answer:
      'Yes. Toner refilling is available for compatible laser printer cartridges, subject to cartridge type and availability. Share your printer model to confirm compatibility.',
  },
  {
    question: 'Do you provide projector repair services?',
    answer:
      'We provide projector troubleshooting and servicing assistance. The exact service depends on the projector model and the issue. Contact us before bringing your device.',
  },
  {
    question: 'Can you repair or replace computer components?',
    answer:
      'We assist with computer component diagnosis and compatible replacement options, including RAM, SSDs, hard drives, motherboards and peripherals.',
  },
  {
    question: 'Do you service printers from HP, Canon and Epson?',
    answer:
      'We can discuss servicing requirements for HP, Canon, Epson, Brother and other printer brands. Availability depends on the model and nature of the problem.',
  },
  {
    question: 'Will I know the service cost before repair?',
    answer:
      'We inspect the device and communicate the estimated service cost before proceeding with the agreed repair or servicing work.',
  },
]

export default function AccessoriesServices() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    device: '',
    brand: '',
    issue: '',
    details: '',
  })

  const [openFaq, setOpenFaq] = useState(0)

  // SEO metadata
  useEffect(() => {
    document.title =
      'Printer, Projector & Computer Accessories Services in Kanpur | S.D. COMPUTER'

    const description =
      'Looking for printer repair, toner refilling or projector servicing in Kanpur? S.D. COMPUTER offers printer troubleshooting, compatible toner refilling, projector services and computer component repair in Kidwai Nagar, Kanpur.'

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.appendChild(metaDescription)
    }

    metaDescription.setAttribute('content', description)

    let canonical = document.querySelector('link[rel="canonical"]')

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }

    canonical.href =
      'https://sd-computer.com/services/printer-services'

    return () => {
      document.title = 'S.D. COMPUTER | Computer Solutions in Kanpur'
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
Hello S.D. COMPUTER!

I am interested in your computer accessories and servicing services.

Name: ${formData.name}
Mobile Number: ${formData.phone}
Location: ${formData.location}
Device / Service: ${formData.device}
Brand / Model: ${formData.brand}
Problem / Requirement: ${formData.issue}

Additional Details:
${formData.details}

Please contact me with service availability and an estimated quotation.

Thank you.
    `

    window.open(
      getWhatsAppLink(message),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <main className="bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-blue-950">
        <div className="absolute inset-0 -z-10">
          <img
            src="./images/computer-accessories-parts.jpg"
            alt="Professional computer and electronic equipment servicing workstation"
            className="h-full w-full object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-950/60" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300">
              <Wrench size={17} />
              Printer, Projector & Computer Services
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Professional Printer & Computer Accessories Services in{' '}
              <span className="text-red-400">Kanpur</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              From printer repair and toner refilling to projector
              servicing and computer component troubleshooting,
              S.D. COMPUTER is your local destination for computer
              accessories and servicing solutions in Kanpur.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
              >
                Request a Service
                <ArrowRight size={18} />
              </a>

              <a
                href={getWhatsAppLink(
                  'Hello S.D. COMPUTER, I need printer/projector/computer accessories servicing.'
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
                Printer Services
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Toner Refilling
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Projector Services
              </span>
            </div>
          </div>

          <div className="relative">
            <img
              src="../../../images/computer-acessories-parts.png"
              alt="Professional printer equipment and office printing setup"
              className="h-[320px] w-full rounded-2xl object-cover shadow-2xl sm:h-[430px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <p className="text-sm font-semibold text-slate-500">
                Your Local Computer & Accessories Service Partner
              </p>

              <p className="mt-1 text-xl font-extrabold text-blue-950">
                S.D. COMPUTER
              </p>

              <p className="mt-1 text-sm text-slate-600">
                Kidwai Nagar, Kanpur
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MAIN SERVICES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Our Services
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Complete Printer, Projector & Computer Accessories Services
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Get assistance with your everyday office and computer
              equipment requirements from one local service provider.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceItems.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-red-300 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-4 text-blue-950">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-lg font-bold text-blue-950">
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

      {/* PRINTER & TONER SECTION */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <img
              src="../../../images/printer-repair.png"
              alt="Printer servicing and office printing equipment"
              className="h-[330px] w-full rounded-2xl object-cover shadow-lg sm:h-[440px]"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Printer Care & Maintenance
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Printer Repair & Toner Refilling in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Having printer problems? Whether your printer is producing
              faded prints, showing paper jam errors or experiencing
              connectivity issues, S.D. COMPUTER can help you explore
              suitable servicing options.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We also offer toner refilling for compatible laser printer
              cartridges, helping customers manage regular printing
              requirements. Service availability depends on the printer
              model and cartridge type.
            </p>

            <div className="mt-7 space-y-4">
              {[
                'Printer troubleshooting and servicing',
                'Toner refilling for compatible cartridges',
                'Paper jam and print quality checks',
                'Printer connectivity assistance',
                'Cartridge and accessory replacement options',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle
                    size={21}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTER, I need printer repair or toner refilling. Please share service availability.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
            >
              Enquire for Printer Service
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* PROJECTOR SECTION */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div className="order-2 lg:order-1">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Projector Solutions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Projector Repair, Servicing & Troubleshooting
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Projectors are essential for classrooms, training
              institutes, conference rooms and presentations.
              S.D. COMPUTER offers projector troubleshooting and
              servicing assistance according to device requirements.
            </p>

            <div className="mt-7 space-y-4">
              {[
                'Projector display and connectivity checks',
                'Image quality and focus troubleshooting',
                'Cleaning and maintenance assistance',
                'Compatible cable and accessory solutions',
                'Projector-related technical support',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle
                    size={21}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTER, I need projector servicing or repair assistance.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-6 py-3.5 font-bold text-white transition hover:bg-red-500"
            >
              Enquire for Projector Service
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1100&q=85"
              alt="Projector and presentation equipment in a professional training room"
              className="h-[330px] w-full rounded-2xl object-cover shadow-lg sm:h-[440px]"
            />
          </div>

        </div>
      </section>

      {/* COMPONENTS SECTION */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <img
              src="../../../images/computer-reparing.jpeg"
              alt="Computer hardware components and accessories for servicing"
              className="h-[330px] w-full rounded-2xl object-cover shadow-lg sm:h-[440px]"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Computer Hardware & Accessories
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Computer Components Repair & Replacement
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              From storage and memory upgrades to peripheral
              troubleshooting, we assist with computer components
              and accessories for home and office users.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                'RAM & SSD',
                'Hard Drives',
                'Motherboards',
                'Keyboards & Mouse',
                'Monitors',
                'Computer Cables',
                'Power Supplies',
                'Other Peripherals',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg bg-white p-3 text-sm font-semibold text-blue-950 shadow-sm"
                >
                  <CheckCircle size={17} className="shrink-0 text-green-600" />
                  {item}
                </div>
              ))}
            </div>

            <Link
              to="/products/computer-accessories"
              className="mt-8 inline-flex items-center gap-2 font-bold text-red-500 hover:text-blue-950"
            >
              Explore Computer Accessories
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICE PROCESS */}
      <section className="bg-blue-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-widest text-red-400">
              Our Service Process
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How Our Repair & Servicing Process Works
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
              A simple and transparent process from your first enquiry
              to the final handover of your device.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500 text-white">
                    <Icon size={30} />
                  </div>

                  <p className="text-sm font-extrabold tracking-widest text-red-400">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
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

      {/* CUSTOMER TYPES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Who We Serve
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Services for Homes, Offices & Educational Institutions
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {customerTypes.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-8 transition hover:border-red-300 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-4 text-blue-950">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Why Choose S.D. COMPUTER
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Your Local Printer & Computer Service Partner in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you need printer servicing, toner refilling,
              projector troubleshooting or computer accessory support,
              S.D. COMPUTER provides a convenient local point of contact
              for your technology requirements.
            </p>

            <div className="mt-8 space-y-4">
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

          </div>

          <div>
            <img
              src="./../../images/local-computer-repair.jpeg"
              alt="Professional technician working with electronic equipment"
              loading="lazy"
              className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[460px]"
            />
          </div>

        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="service-enquiry" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Book a Service
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Request Printer, Projector or Computer Accessories Service
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Tell us which device needs servicing and briefly explain
              the problem. Our team can help you understand the
              available service options.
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
                    href="tel:9455816112"
                    className="mt-1 block text-slate-600 hover:text-red-500"
                  >
                    9455816112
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
                    128/138, K-Block, Kidwai Nagar,
                    Kanpur – 208011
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
                    href={getWhatsAppLink(
                      'Hello S.D. COMPUTER, I need a servicing quotation.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-slate-600 hover:text-red-500"
                  >
                    Chat with S.D. COMPUTER
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-lg sm:p-9"
          >
            <h3 className="mb-2 text-2xl font-extrabold text-blue-950">
              Tell Us Your Service Requirements
            </h3>

            <p className="mb-7 text-sm text-slate-500">
              Complete this form to continue on WhatsApp.
            </p>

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
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Location / Area *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter your area in Kanpur"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Device / Service Required *
                </label>
                <select
                  name="device"
                  value={formData.device}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select a service</option>
                  <option value="Printer Repair & Servicing">Printer Repair & Servicing</option>
                  <option value="Toner Refilling">Toner Refilling</option>
                  <option value="Projector Repair & Servicing">Projector Repair & Servicing</option>
                  <option value="Computer Components">Computer Components</option>
                  <option value="Monitor & Display">Monitor & Display</option>
                  <option value="Keyboard / Mouse / Accessories">Keyboard / Mouse / Accessories</option>
                  <option value="Other Computer Services">Other Computer Services</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Brand / Model
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="e.g. HP, Canon, Epson, Brother"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Describe Your Problem *
                </label>
                <textarea
                  name="issue"
                  value={formData.issue}
                  onChange={handleChange}
                  rows="3"
                  required
                  placeholder="Briefly explain the issue..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Additional Details
                </label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Any other information or requirements..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Send Service Enquiry on WhatsApp
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Your enquiry will open in WhatsApp for you to review and send.
              </p>

            </div>
          </form>

        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Customer Questions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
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
              Need Printer, Projector or Computer Servicing?
            </h2>

            <p className="mt-3 text-red-50">
              Contact S.D. COMPUTER for service enquiries in Kanpur.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Hello S.D. COMPUTER, I need printer/projector/computer accessories servicing.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-red-600 transition hover:bg-blue-950 hover:text-white"
          >
            <MessageCircle size={20} />
            Get Service Assistance
          </a>

        </div>
      </section>

    </main>
  )
}


import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Camera,
  ShieldCheck,
  Video,
  Monitor,
  HardDrive,
  Smartphone,
  Network,
  Wrench,
  ClipboardCheck,
  Settings,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  ChevronDown,
  Building2,
  School,
  Store,
  Warehouse,
  Headphones,
} from 'lucide-react'

import { getWhatsAppLink } from '../../utils/whatsapp'

const cameraSolutions = [
  {
    icon: Camera,
    title: 'CP PLUS IP Cameras',
    description:
      'Explore IP-based CCTV camera solutions for high-quality video surveillance, network connectivity and remote monitoring.',
  },
  {
    icon: Video,
    title: 'HD CCTV Cameras',
    description:
      'Reliable HD analog camera solutions for homes, shops, offices and institutions with compatible DVR systems.',
  },
  {
    icon: HardDrive,
    title: 'DVR & NVR Systems',
    description:
      'Recording and storage solutions to help monitor, record and review surveillance footage.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Remote Viewing',
    description:
      'View compatible CCTV camera feeds remotely through supported mobile applications and internet connectivity.',
  },
  {
    icon: Network,
    title: 'Networking & Cabling',
    description:
      'Camera connectivity, wiring, networking accessories and installation planning according to site requirements.',
  },
  {
    icon: Monitor,
    title: 'Monitoring Displays',
    description:
      'Monitor and display solutions for viewing camera feeds at homes, offices, shops and commercial locations.',
  },
]

const applications = [
  {
    icon: School,
    title: 'Schools & Colleges',
    description:
      'Surveillance solutions for classrooms, entrances, corridors and campus common areas.',
    image:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Building2,
    title: 'Offices & Businesses',
    description:
      'Monitor office entrances, work areas, reception spaces and business premises.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Store,
    title: 'Shops & Showrooms',
    description:
      'Improve visibility around billing counters, product displays, entrances and storage areas.',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Warehouse,
    title: 'Warehouses & Factories',
    description:
      'Surveillance coverage for storage areas, loading zones, production spaces and entry points.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
  },
]

const installationSteps = [
  {
    number: '01',
    icon: ClipboardCheck,
    title: 'Site Visit & Requirement Analysis',
    description:
      'We understand your security requirements, inspect the location and identify suitable camera positions.',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Camera Selection & Quotation',
    description:
      'We recommend suitable CP PLUS IP or HD camera options, recording equipment and accessories based on your requirements and budget.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Professional Installation',
    description:
      'Camera mounting, cabling, connections and equipment installation are carried out according to the agreed project scope.',
  },
  {
    number: '04',
    icon: Network,
    title: 'Configuration & Testing',
    description:
      'We configure compatible recording systems, check camera views and test recording and remote access where applicable.',
  },
  {
    number: '05',
    icon: Headphones,
    title: 'Handover & Support',
    description:
      'We explain the basic system operation and discuss available maintenance and support options.',
  },
]

const benefits = [
  'CP PLUS camera solutions',
  'IP-based and HD camera options',
  'Suitable camera selection according to site requirements',
  'DVR, NVR and recording solutions',
  'Installation and configuration assistance',
  'Mobile viewing setup on compatible systems',
  'Support and maintenance options',
  'Solutions for homes and commercial premises',
]

const faqs = [
  {
    question: 'Which CCTV camera brands do you provide?',
    answer:
      'S.D. COMPUTER offers CP PLUS CCTV camera solutions along with other camera options depending on availability and customer requirements. Contact us to confirm the available models.',
  },
  {
    question: 'What is the difference between IP cameras and HD cameras?',
    answer:
      'IP cameras transmit video over a network and generally work with compatible NVR systems. HD analog cameras transmit video through compatible cabling to a DVR. The suitable option depends on your location, existing wiring, budget and surveillance requirements.',
  },
  {
    question: 'Do you provide CCTV installation in Kanpur?',
    answer:
      'Yes. S.D. COMPUTER is based in Kidwai Nagar, Kanpur and provides CCTV installation solutions across Kanpur. Contact us to discuss your location and project requirements.',
  },
  {
    question: 'Can I view CCTV cameras on my mobile phone?',
    answer:
      'Yes. Remote mobile viewing can be configured on compatible camera and recording systems. A suitable internet connection and application configuration are generally required.',
  },
  {
    question: 'How much does a 4-camera CCTV installation cost?',
    answer:
      'The cost depends on the camera type, recording equipment, storage capacity, cable length, installation requirements and location. Contact us for a customised quotation.',
  },
  {
    question: 'Do you provide CCTV maintenance and support?',
    answer:
      'You can contact S.D. COMPUTER for CCTV troubleshooting and support. Maintenance or AMC arrangements can be discussed according to the system and service requirements.',
  },
]

export default function CCTVInstallation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    property: '',
    cameraType: '',
    quantity: '',
    requirement: '',
  })

  const [openFaq, setOpenFaq] = useState(0)

  // SEO metadata
  useEffect(() => {
    document.title =
      'CCTV Installation in Kanpur | CP PLUS IP & HD Cameras | S.D. COMPUTER'

    const description =
      'Looking for CCTV installation in Kanpur? S.D. COMPUTER offers CP PLUS IP cameras, HD CCTV cameras, DVR, NVR, mobile viewing and CCTV installation solutions for homes, shops, offices and institutions.'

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
      'https://sd-computer.com/services/cctv-installation'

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

I am interested in CCTV installation services.

Name: ${formData.name}
Contact Number: ${formData.phone}
Installation Location: ${formData.location}
Property Type: ${formData.property}
Camera Preference: ${formData.cameraType}
Number of Cameras: ${formData.quantity}

Additional Requirements:
${formData.requirement}

Please contact me with a suitable CCTV solution and quotation.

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
            src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=2000&q=85"
            alt="Professional CCTV security camera surveillance installation"
            className="h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/90 to-blue-950/50" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300">
              <ShieldCheck size={17} />
              CCTV Security & Surveillance Solutions
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Professional{' '}
              <span className="text-red-400">CCTV Installation</span>{' '}
              Services in Kanpur
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Protect your home, office, shop or institution with
              reliable CCTV surveillance solutions from S.D. COMPUTER.
              Explore CP PLUS IP-based cameras, HD CCTV cameras,
              DVR, NVR and professional installation solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#cctv-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
              >
                <MessageCircle size={19} />
                Request a Quotation
              </a>

              <a
                href="tel:9455816112"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 font-bold text-white transition hover:bg-white hover:text-blue-950"
              >
                <Phone size={18} />
                Call for Site Visit
              </a>

            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">

              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                CP PLUS Solutions
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                IP & HD Cameras
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Installation Support
              </span>

            </div>
          </div>

          {/* INSTALLATION IMAGE */}
          <div className="relative">

            <img
              src="../../../images/install-cctv.png"
              alt="Technician working on professional security and surveillance equipment"
              className="h-[320px] w-full rounded-2xl object-cover shadow-2xl sm:h-[430px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <p className="text-sm font-semibold text-slate-500">
                Your Local CCTV & Computer Solutions Partner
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

      {/* CP PLUS BRAND SECTION */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <img
              src="https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1100&q=85"
              alt="CCTV security cameras and surveillance equipment"
              className="h-[320px] w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Trusted Camera Solutions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Explore <span className="text-red-500">CP PLUS</span> CCTV
              Camera Solutions
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              S.D. COMPUTER offers CP PLUS CCTV camera solutions for
              residential and commercial security requirements. Choose
              from IP-based cameras, HD cameras and compatible recording
              systems according to your site and budget.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We can help you understand camera placement, recording
              requirements, storage options and remote viewing
              possibilities before finalising your CCTV setup.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              {[
                'CP PLUS IP Cameras',
                'HD CCTV Cameras',
                'DVR & NVR Systems',
                'Remote Mobile Viewing',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-950"
                >
                  {item}
                </span>
              ))}

            </div>

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTER, I want to know about CP PLUS IP and HD CCTV camera options.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-red-500 hover:text-blue-950"
            >
              Enquire About CP PLUS Cameras
              <ArrowRight size={18} />
            </a>

          </div>
        </div>
      </section>

      {/* CAMERA SOLUTIONS */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Our CCTV Solutions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Complete CCTV Camera & Surveillance Solutions
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From camera selection to recording equipment and
              installation, explore the components required for a
              reliable CCTV security system.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {cameraSolutions.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-red-300 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-4 text-blue-950">
                    <Icon size={29} />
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

      {/* INSTALLATION PROCESS */}
      <section className="bg-blue-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-widest text-red-400">
              Our Installation Process
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How Our CCTV Installation Works
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
              A simple and transparent process to help you get the
              right CCTV surveillance system for your property.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

            {installationSteps.map((step) => {
              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  className="text-center"
                >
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

      {/* APPLICATIONS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Where CCTV Helps
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              CCTV Installation for Homes & Businesses
            </h2>

            <p className="mt-4 text-slate-600">
              Customised surveillance solutions for different property
              types and security requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {applications.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={`CCTV surveillance solutions for ${item.title.toLowerCase()}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                      <Icon size={20} />
                      <h3 className="font-bold">{item.title}</h3>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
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
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Choose S.D. COMPUTER for CCTV Installation in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choosing the right CCTV system is important for effective
              surveillance. We help customers explore suitable cameras,
              recording systems and accessories according to their
              property, coverage requirements and budget.
            </p>

            <div className="mt-8 space-y-4">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3"
                >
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
                'Hello S.D. COMPUTER, I want to discuss CCTV installation for my property in Kanpur.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-6 py-3.5 font-bold text-white transition hover:bg-red-500"
            >
              Discuss Your CCTV Requirement
              <ArrowRight size={18} />
            </a>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1100&q=85"
              alt="Security camera surveillance system installed at a property"
              loading="lazy"
              className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[460px]"
            />
          </div>

        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="cctv-enquiry" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Get a CCTV Quotation
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Request CCTV Installation in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Need CCTV cameras for your home, shop, office, school or
              warehouse? Share a few details about your requirements.
              Our team can help you explore suitable CP PLUS IP cameras,
              HD camera systems and installation options.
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
                      'Hello S.D. COMPUTER, I need CCTV installation information.'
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

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-lg sm:p-9"
          >
            <h3 className="mb-2 text-2xl font-extrabold text-blue-950">
              Tell Us Your CCTV Requirements
            </h3>

            <p className="mb-7 text-sm text-slate-500">
              Fill in the details and continue to WhatsApp.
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Installation Location *
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Area / City"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Property Type *
                </label>

                <select
                  name="property"
                  value={formData.property}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select property type</option>
                  <option value="Home / Residential">Home / Residential</option>
                  <option value="Shop / Showroom">Shop / Showroom</option>
                  <option value="Office / Business">Office / Business</option>
                  <option value="School / College">School / College</option>
                  <option value="Warehouse / Factory">Warehouse / Factory</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Preferred Camera Type
                </label>

                <select
                  name="cameraType"
                  value={formData.cameraType}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Not sure / Need guidance</option>
                  <option value="CP PLUS IP Cameras">CP PLUS IP Cameras</option>
                  <option value="HD CCTV Cameras">HD CCTV Cameras</option>
                  <option value="Both IP and HD options">Both IP and HD options</option>
                  <option value="Other camera options">Other camera options</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Number of Cameras Required *
                </label>

                <select
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select quantity</option>
                  <option value="1-2">1–2 Cameras</option>
                  <option value="3-4">3–4 Cameras</option>
                  <option value="5-8">5–8 Cameras</option>
                  <option value="9-16">9–16 Cameras</option>
                  <option value="More than 16">More than 16 Cameras</option>
                  <option value="Need consultation">Need consultation</option>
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
                  placeholder="Tell us about your location, coverage requirements, storage needs or budget..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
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
              Frequently Asked Questions About CCTV Installation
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
              Secure Your Property with the Right CCTV System
            </h2>

            <p className="mt-3 text-red-50">
              Contact S.D. COMPUTER for CP PLUS cameras and CCTV
              installation solutions in Kanpur.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Hello S.D. COMPUTER, I want a CCTV installation quotation.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-red-600 transition hover:bg-blue-950 hover:text-white"
          >
            <MessageCircle size={20} />
            Get a CCTV Quotation
          </a>

        </div>
      </section>

    </main>
  )
}

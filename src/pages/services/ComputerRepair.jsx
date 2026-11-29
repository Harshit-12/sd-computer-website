
import { useEffect, useState } from 'react'
import {
  Laptop,
  Monitor,
  Wrench,
  HardDrive,
  Cpu,
  Keyboard,
  Wifi,
  ShieldCheck,
  Truck,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  ClipboardList,
  Search,
  Settings,
  PackageCheck,
  ChevronDown,
  Clock,
  Building2,
  Home,
  BriefcaseBusiness,
} from 'lucide-react'

import { getWhatsAppLink } from '../../utils/whatsapp'

const repairServices = [
  {
    icon: Laptop,
    title: 'Laptop Repair',
    description:
      'Laptop troubleshooting, hardware repairs, performance issues, keyboard problems, display issues and general servicing.',
  },
  {
    icon: Monitor,
    title: 'Desktop Computer Repair',
    description:
      'Desktop troubleshooting, system repair, hardware replacement, boot issues and computer performance improvement.',
  },
  {
    icon: HardDrive,
    title: 'SSD & RAM Upgrade',
    description:
      'Upgrade compatible laptops and desktops with SSD storage and additional RAM for improved performance.',
  },
  {
    icon: Cpu,
    title: 'Hardware Repair & Replacement',
    description:
      'Diagnosis and repair of computer hardware issues, including compatible components and replacement parts.',
  },
  {
    icon: Settings,
    title: 'Windows Installation & Software',
    description:
      'Windows installation, driver configuration, software installation and operating system troubleshooting.',
  },
  {
    icon: Wifi,
    title: 'Networking & Connectivity',
    description:
      'Troubleshooting Wi-Fi, LAN, internet connectivity and related computer networking issues.',
  },
  {
    icon: Keyboard,
    title: 'Keyboard, Display & Accessories',
    description:
      'Assistance with keyboard, mouse, display, ports and other computer peripheral-related problems.',
  },
  {
    icon: Wrench,
    title: 'Computer Cleaning & Maintenance',
    description:
      'Computer cleaning, system checks and preventive maintenance to help maintain reliable performance.',
  },
]

const repairSteps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Book a Repair',
    description:
      'Contact us on WhatsApp or call and explain the issue with your laptop or desktop.',
  },
  {
    number: '02',
    icon: Truck,
    title: 'Doorstep Pickup',
    description:
      'Share your location and arrange device pickup, subject to service availability in your area.',
  },
  {
    number: '03',
    icon: Search,
    title: 'Diagnosis & Quotation',
    description:
      'We inspect the device, identify the problem and communicate the estimated repair cost.',
  },
  {
    number: '04',
    icon: Wrench,
    title: 'Repair & Testing',
    description:
      'After your approval, the required repair or servicing is carried out and the device is tested.',
  },
  {
    number: '05',
    icon: PackageCheck,
    title: 'Doorstep Delivery',
    description:
      'Once the repair is completed, arrange delivery of your device to your address.',
  },
]

const customerTypes = [
  {
    icon: Home,
    title: 'Home Users',
    description:
      'Convenient computer and laptop repair support without needing to visit the shop.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Working Professionals',
    description:
      'Get assistance with laptop performance, software, hardware and connectivity problems.',
  },
  {
    icon: Building2,
    title: 'Offices & Businesses',
    description:
      'Computer troubleshooting and maintenance support for office systems and workstations.',
  },
]

const benefits = [
  'Laptop and desktop repair services',
  'Doorstep pickup and delivery facility in Kanpur',
  'Diagnosis before proceeding with repairs',
  'Repair quotation shared for approval',
  'SSD and RAM upgrade options',
  'Windows and software troubleshooting',
  'Computer accessories and replacement options',
  'Local support from Kidwai Nagar, Kanpur',
]

const faqs = [
  {
    question: 'Do you provide doorstep laptop repair in Kanpur?',
    answer:
      'Yes. S.D. COMPUTERS offers doorstep pickup and delivery for eligible laptop and desktop repair requests in Kanpur. Pickup and delivery availability depends on your location and service arrangements. Contact us to confirm.',
  },
  {
    question: 'Do I need to visit your shop for computer repair?',
    answer:
      'Not necessarily. You can contact us and request doorstep pickup. We will confirm whether pickup is available in your area and explain the next steps.',
  },
  {
    question: 'What types of laptop and desktop problems do you repair?',
    answer:
      'We assist with hardware issues, slow performance, Windows and software problems, SSD and RAM upgrades, display and keyboard issues, boot problems and other computer troubleshooting requirements.',
  },
  {
    question: 'Will I know the repair cost before the repair?',
    answer:
      'The device is inspected first and the estimated repair cost is communicated. Repair work should proceed after you approve the quotation.',
  },
  {
    question: 'Do you provide SSD and RAM upgrades?',
    answer:
      'Yes. We provide compatible SSD and RAM upgrade options for supported laptops and desktops. The suitable upgrade depends on your device model and specifications.',
  },
  {
    question: 'Where is S.D. COMPUTERS located?',
    answer:
      'S.D. COMPUTERS is located at 128/138, K-Block, Kidwai Nagar, Kanpur – 208011. Contact us for repair enquiries and pickup availability.',
  },
]

export default function ComputerRepair() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    device: '',
    issue: '',
    pickup: 'Yes, I need doorstep pickup',
    details: '',
  })

  const [openFaq, setOpenFaq] = useState(0)

  // SEO metadata
  useEffect(() => {
    document.title =
      'Laptop & Computer Repair in Kanpur | Doorstep Pickup | S.D. COMPUTERS'

    const description =
      'Looking for laptop or computer repair in Kanpur? S.D. COMPUTERS offers laptop repair, desktop servicing, SSD and RAM upgrades, Windows troubleshooting and doorstep pickup and delivery in eligible areas.'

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
      'https://sd-computer.com/services/computer-repair'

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

I need computer/laptop repair services.

Name: ${formData.name}
Contact Number: ${formData.phone}
Pickup Location: ${formData.location}
Device: ${formData.device}
Problem: ${formData.issue}
Doorstep Pickup: ${formData.pickup}

Additional Details:
${formData.details}

Please contact me regarding repair and pickup availability.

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
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=2000&q=85"
            alt="Professional computer technician repairing electronic equipment"
            className="h-full w-full object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-950/60" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300">
              <Wrench size={17} />
              Laptop & Desktop Repair Services
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Professional Laptop & Computer Repair in{' '}
              <span className="text-red-400">Kanpur</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Facing laptop or desktop problems? Get reliable computer
              repair, hardware troubleshooting, SSD upgrades, Windows
              installation and maintenance services from S.D. COMPUTERS.
            </p>

            <div className="mt-7 rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Truck className="shrink-0 text-red-400" size={30} />
                <div>
                  <h2 className="text-xl font-extrabold text-white">
                    Doorstep Pickup & Delivery
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-blue-100">
                    Can't visit our shop? Request device pickup and
                    delivery in eligible areas of Kanpur.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#repair-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
              >
                Book a Repair
                <ArrowRight size={18} />
              </a>

              <a
                href={getWhatsAppLink(
                  'Hello S.D. COMPUTERS, I need laptop/computer repair and would like to know about doorstep pickup.'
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
                Laptop & Desktop Repair
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Doorstep Pickup
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-400" />
                Local Support
              </span>
            </div>
          </div>

          <div className="relative">
            <img
              src="../../../images/laptop-repair-hero.png"
              alt="Computer repair technician working on a desktop computer"
              className="h-[320px] w-full rounded-2xl object-cover shadow-2xl sm:h-[430px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <p className="text-sm font-semibold text-slate-500">
                Computer Repair & IT Support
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

      {/* DOORSTEP PICKUP & DELIVERY */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <img
              src="../../../images/doorstep-pickup.png"
              alt="Convenient doorstep service at a residential property"
              className="h-[330px] w-full rounded-2xl object-cover shadow-lg sm:h-[440px]"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Convenient Repair Service
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Doorstep Laptop Pickup & Delivery in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A computer problem shouldn't disrupt your entire day.
              With S.D. COMPUTERS' doorstep pickup and delivery facility,
              you can request repair assistance without necessarily
              visiting our store.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Simply share your location and device problem. We will
              confirm pickup availability, coordinate the collection,
              inspect the device and communicate the estimated repair
              cost before proceeding.
            </p>

            <div className="mt-7 space-y-4">

              {[
                'Request pickup through WhatsApp or phone',
                'Share your location and device details',
                'Get a repair estimate after diagnosis',
                'Approve the repair before work begins',
                'Arrange delivery after repair completion',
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
                'Hello S.D. COMPUTERS, I want to arrange doorstep pickup for my laptop/computer repair in Kanpur.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-3.5 font-bold text-white transition hover:bg-red-600"
            >
              <Truck size={19} />
              Request Doorstep Pickup
            </a>
          </div>

        </div>
      </section>

      {/* REPAIR SERVICES */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              What We Repair
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Laptop, Desktop & Computer Repair Services
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From everyday computer issues to hardware upgrades,
              explore our repair and maintenance services.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {repairServices.map((item) => {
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

      {/* REPAIR PROCESS */}
      <section className="bg-blue-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-widest text-red-400">
              Easy 5-Step Process
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How Our Computer Repair Service Works
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
              From booking to doorstep delivery, we aim to make
              computer repair simple and convenient.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

            {repairSteps.map((step) => {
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

      {/* WHO CAN USE OUR SERVICES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Repair Support for Everyone
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Computer Repair Solutions for Homes & Businesses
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
                  <div className="mb-5 inline-flex rounded-xl bg-red-50 p-4 text-red-500">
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
              Why Choose S.D. COMPUTERS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Your Local Laptop & Computer Repair Partner in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether your laptop is running slowly, your desktop is
              not starting or you need a hardware upgrade, S.D. COMPUTERS
              provides repair assistance for everyday computer problems.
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

            <a
              href={getWhatsAppLink(
                'Hello S.D. COMPUTERS, I need computer repair assistance.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-6 py-3.5 font-bold text-white transition hover:bg-red-500"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </a>
          </div>

          <div>
            <img
              src="../../../images/laptop-service.png"
              alt="Desktop computer hardware and components being serviced"
              loading="lazy"
              className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[460px]"
            />
          </div>

        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="repair-enquiry" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Book a Repair
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Request Laptop or Computer Repair in Kanpur
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Tell us what is wrong with your device. You can also
              request doorstep pickup if you are unable to visit
              our store.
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
                  <Truck size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">
                    Doorstep Pickup & Delivery
                  </h3>

                  <p className="mt-1 text-slate-600">
                    Contact us to confirm pickup availability
                    for your location in Kanpur.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-lg sm:p-9"
          >
            <h3 className="mb-2 text-2xl font-extrabold text-blue-950">
              Tell Us About Your Device
            </h3>

            <p className="mb-7 text-sm text-slate-500">
              Fill in the details to continue on WhatsApp.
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
                  Pickup Location / Area *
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
                  Device Type *
                </label>

                <select
                  name="device"
                  value={formData.device}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select your device</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop Computer">Desktop Computer</option>
                  <option value="All-in-One PC">All-in-One PC</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  What is the problem? *
                </label>

                <select
                  name="issue"
                  value={formData.issue}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option value="">Select a problem</option>
                  <option value="Laptop/Desktop not starting">Not Starting</option>
                  <option value="Slow computer performance">Slow Performance</option>
                  <option value="Display or screen issue">Display / Screen Issue</option>
                  <option value="Keyboard or touchpad issue">Keyboard / Touchpad Issue</option>
                  <option value="Windows or software issue">Windows / Software Issue</option>
                  <option value="SSD or RAM upgrade">SSD / RAM Upgrade</option>
                  <option value="Hardware issue">Hardware Issue</option>
                  <option value="Other / Need diagnosis">Other / Need Diagnosis</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Do You Need Doorstep Pickup?
                </label>

                <select
                  name="pickup"
                  value={formData.pickup}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                >
                  <option>Yes, I need doorstep pickup</option>
                  <option>No, I will visit the store</option>
                  <option>I want to know more</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Additional Details
                </label>

                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Device model, issue details or any other information..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Send Repair Request on WhatsApp
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Your enquiry will open in WhatsApp for you to review
                and send to our team.
              </p>

            </div>
          </form>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-red-500">
              Customer Questions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Frequently Asked Questions About Computer Repair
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
              Need Computer Repair? We Can Pick It Up!
            </h2>

            <p className="mt-3 text-red-50">
              Contact S.D. COMPUTERS for laptop and desktop repair
              services in Kanpur.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Hello S.D. COMPUTERS, I need computer repair and doorstep pickup service.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-red-600 transition hover:bg-blue-950 hover:text-white"
          >
            <Truck size={20} />
            Book Doorstep Pickup
          </a>

        </div>
      </section>

    </main>
  )
}

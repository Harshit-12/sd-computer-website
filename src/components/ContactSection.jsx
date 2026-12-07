import { useState } from 'react'
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { products } from '../data/products'
import { services } from '../data/services'
import { BUSINESS, getWhatsAppLink } from '../utils/whatsapp'

const serviceDetails = {
  'Laptop & Computer Repair': {
    label: 'What kind of repair do you need?',
    options: [
      'Laptop repair',
      'Desktop computer repair',
      'Windows installation',
      'SSD upgrade',
      'RAM upgrade',
      'Computer maintenance',
      'Other repair request',
    ],
  },
  'CCTV Installation': {
    label: 'What CCTV solution are you interested in?',
    options: [
      'CP PLUS HD camera system',
      'CP PLUS IP camera system',
      'DVR / NVR system',
      'Camera installation',
      'Remote mobile viewing setup',
      'Site visit or security consultation',
    ],
  },
  'Computer Lab Setup': {
    label: 'What do you need for your institution?',
    options: [
      'Complete computer lab setup',
      'Desktop computers and monitors',
      'UPS and computer accessories',
      'Bulk supply or customised quotation',
    ],
  },
  'Computer Accessories Services': {
    label: 'Which product or service do you need?',
    options: [
      'Printer repair',
      'Toner refilling',
      'Projector servicing',
      'Monitor or computer component support',
      'Computer accessories enquiry',
    ],
  },
  other: {
    label: 'What is your enquiry about?',
    options: [
      'Core i7 desktop with free Wi-Fi',
      'Core i5 / i7 laptop with free mobile',
      'CCTV camera with free Wi-Fi',
      'Laser printer with free paper and ink',
      'Order or availability',
      'General question',
      'Other request',
    ],
  },
}

const inputClassName =
  'mt-2 w-full rounded-lg border border-blue-800 bg-white px-4 py-3 text-blue-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30'

const labelClassName = 'block text-sm font-semibold text-blue-50'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: '',
    enquiryDetail: '',
    productModel: '',
    quantity: '1',
    condition: '',
    location: '',
    message: '',
  })
  const [submitMessage, setSubmitMessage] = useState('')
  const [fallbackLink, setFallbackLink] = useState('')

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`
  const selectedDetails =
    formData.enquiryType === 'product'
      ? {
          label: 'Which product are you interested in?',
          options: [
            'Desktop Computers',
            ...products.map((product) => product.name),
          ],
        }
      : serviceDetails[formData.enquiryType] || null
  const requiresLocation = [
    'Laptop & Computer Repair',
    'CCTV Installation',
    'Computer Lab Setup',
  ].includes(formData.enquiryType)
  const asksProductCondition =
    formData.enquiryType === 'product' &&
    formData.enquiryDetail === 'New & Refurbished Laptops'

  const handleEnquiryTypeChange = (event) => {
    setFormData((current) => ({
      ...current,
      enquiryType: event.target.value,
      enquiryDetail: '',
      productModel: '',
      quantity: '1',
      condition: '',
      location: '',
    }))
    setSubmitMessage('')
    setFallbackLink('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const selectedType =
      formData.enquiryType === 'product'
        ? 'Product enquiry'
        : formData.enquiryType
    const messageLines = [
      `Hello ${BUSINESS.name}, I would like to make an enquiry.`,
      '',
      `Name: ${formData.name.trim()}`,
      `WhatsApp number: ${formData.phone.trim()}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      `Enquiry type: ${selectedType}`,
      `Interested in: ${formData.enquiryDetail}`,
      formData.productModel.trim()
        ? `Brand / model: ${formData.productModel.trim()}`
        : null,
      formData.enquiryType === 'product'
        ? `Quantity: ${formData.quantity}`
        : null,
      formData.condition ? `Condition preference: ${formData.condition}` : null,
      formData.location.trim()
        ? `Area / service location: ${formData.location.trim()}`
        : null,
      formData.message.trim()
        ? `Additional details: ${formData.message.trim()}`
        : null,
      '',
      'Sent from sd-computers.in',
    ].filter((line) => line !== null)
    const whatsappUrl = getWhatsAppLink(messageLines.join('\n'))
    const whatsappWindow = window.open(whatsappUrl, '_blank')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      setSubmitMessage(
        'WhatsApp opened with your enquiry. Review the details there and press Send to contact us.',
      )
      setFallbackLink('')
    } else {
      setSubmitMessage(
        'Your browser blocked the new tab. Use the link below to open your prefilled enquiry in WhatsApp.',
      )
      setFallbackLink(whatsappUrl)
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-widest text-red-600">
            Get In Touch
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
            Let&apos;s Find Your Solution
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Ask us about laptops, MacBooks, printers, CCTV, computer accessories,
            repairs or a complete computer lab setup. Share a few details and
            we&apos;ll help you with the next step.
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-red-600" />
              <div>
                <h3 className="font-bold text-blue-950">Our Address</h3>
                <p className="mt-1 text-slate-600">{BUSINESS.address}</p>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-bold text-blue-800 underline"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-red-600" />
              <div>
                <h3 className="font-bold text-blue-950">Call Us</h3>
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="mt-1 block text-slate-600 hover:text-red-600"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="mt-1 shrink-0 text-red-600" />
              <div>
                <h3 className="font-bold text-blue-950">Email Us</h3>
                <a
                  className="mt-1 inline-block text-slate-600 hover:text-red-600"
                  href="mailto:contact@sd-computers.in"
                >
                  contact@sd-computers.in
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
              <MessageCircle className="shrink-0 text-red-600" size={20} />
              Your details are placed into a WhatsApp message on your device.
              Review it and press Send to complete your enquiry.
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-blue-950 p-6 text-white shadow-xl sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3 text-red-400">
              <Send size={23} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Tell us what you need</h3>
              <p className="mt-1 text-sm text-blue-100">
                We&apos;ll prepare your enquiry for WhatsApp.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                Your name <span className="text-red-300">*</span>
                <input
                  autoComplete="name"
                  className={inputClassName}
                  name="name"
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  placeholder="e.g. Rahul Sharma"
                  required
                  value={formData.name}
                />
              </label>

              <label className={labelClassName}>
                WhatsApp number <span className="text-red-300">*</span>
                <input
                  autoComplete="tel"
                  className={inputClassName}
                  name="phone"
                  onChange={(event) =>
                    setFormData({ ...formData, phone: event.target.value })
                  }
                  placeholder="Your contact number"
                  required
                  type="tel"
                  value={formData.phone}
                />
              </label>
            </div>

            <label className={labelClassName}>
              Email address <span className="font-normal text-blue-200">(optional)</span>
              <input
                autoComplete="email"
                className={inputClassName}
                name="email"
                onChange={(event) =>
                  setFormData({ ...formData, email: event.target.value })
                }
                placeholder="you@example.com"
                type="email"
                value={formData.email}
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                How can we help? <span className="text-red-300">*</span>
                <select
                  className={inputClassName}
                  name="enquiryType"
                  onChange={handleEnquiryTypeChange}
                  required
                  value={formData.enquiryType}
                >
                  <option value="">Select a product or service</option>
                  <option value="product">Product purchase or availability</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="other">Something else</option>
                </select>
              </label>

              {selectedDetails && (
                <label className={labelClassName}>
                  {selectedDetails.label}{' '}
                  <span className="text-red-300">*</span>
                  <select
                    className={inputClassName}
                    name="enquiryDetail"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        enquiryDetail: event.target.value,
                      })
                    }
                    required
                    value={formData.enquiryDetail}
                  >
                    <option value="">Choose an option</option>
                    {selectedDetails.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {formData.enquiryType === 'product' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClassName}>
                  Brand or model <span className="font-normal text-blue-200">(optional)</span>
                  <input
                    className={inputClassName}
                    name="productModel"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        productModel: event.target.value,
                      })
                    }
                    placeholder="e.g. HP, Dell, or a model number"
                    value={formData.productModel}
                  />
                </label>

                <label className={labelClassName}>
                  Quantity <span className="text-red-300">*</span>
                  <input
                    className={inputClassName}
                    min="1"
                    name="quantity"
                    onChange={(event) =>
                      setFormData({ ...formData, quantity: event.target.value })
                    }
                    required
                    type="number"
                    value={formData.quantity}
                  />
                </label>

                {asksProductCondition && (
                  <label className={labelClassName}>
                    Laptop condition preference
                    <select
                      className={inputClassName}
                      name="condition"
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          condition: event.target.value,
                        })
                      }
                      value={formData.condition}
                    >
                      <option value="">No preference</option>
                      <option value="New">New</option>
                      <option value="Refurbished">Refurbished</option>
                      <option value="Either">Either</option>
                    </select>
                  </label>
                )}
              </div>
            )}

            <label className={labelClassName}>
              {requiresLocation ? 'Service area / location' : 'Your area'}{' '}
              {requiresLocation ? (
                <span className="text-red-300">*</span>
              ) : (
                <span className="font-normal text-blue-200">(optional)</span>
              )}
              <input
                autoComplete="address-level2"
                className={inputClassName}
                name="location"
                onChange={(event) =>
                  setFormData({ ...formData, location: event.target.value })
                }
                placeholder="Area or locality in/around Kanpur"
                required={requiresLocation}
                value={formData.location}
              />
            </label>

            <label className={labelClassName}>
              Additional details{' '}
              <span className="font-normal text-blue-200">(optional)</span>
              <textarea
                className={inputClassName}
                name="message"
                onChange={(event) =>
                  setFormData({ ...formData, message: event.target.value })
                }
                placeholder="Share your budget, requirements, issue, or preferred time to contact you."
                rows="3"
                value={formData.message}
              />
            </label>

            <button
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 font-bold text-white transition hover:bg-red-700 focus-visible:outline-white sm:w-auto"
              type="submit"
            >
              <MessageCircle size={19} />
              Continue to WhatsApp
              <ArrowRight size={18} />
            </button>

            {submitMessage && (
              <div aria-live="polite" className="rounded-lg bg-blue-900 p-4 text-sm text-blue-50">
                <p>{submitMessage}</p>
                {fallbackLink && (
                  <a
                    className="mt-2 inline-flex items-center gap-2 font-bold text-red-300 underline hover:text-white"
                    href={fallbackLink}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open WhatsApp
                    <ArrowRight size={15} />
                  </a>
                )}
              </div>
            )}
          </form>

          <p className="mt-5 flex items-center gap-2 text-xs text-blue-200">
            <ShieldCheck size={14} />
            Your message is only shared when you send it in WhatsApp.
          </p>
        </div>
      </div>
    </section>
  )
}

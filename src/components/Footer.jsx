import { BUSINESS } from '../utils/whatsapp'
import { Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-8 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-2 sm:px-6 sm:text-left lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-xl font-extrabold">
            S.D. <span className="text-red-500">COMPUTERS</span>
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Your Technology Partner
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Kidwai Nagar, Kanpur
          </p>
        </div>

        <div>
          <h4 className="font-bold">Contact Us</h4>
          <div className="mt-3 flex flex-col items-center gap-3 text-sm text-slate-400 sm:items-start">
            <a
              href="mailto:contact@sd-computers.in"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Mail size={16} aria-hidden="true" />
              contact@sd-computers.in
            </a>
            <a
              href="tel:+919455816112"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Phone size={16} aria-hidden="true" />
              9455816112
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold">Follow Us</h4>
          <div className="mt-3 flex justify-center gap-4 text-sm text-slate-400 sm:justify-start">
            <a
              href="https://www.facebook.com/share/1BkEuxVES8/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit S.D. Computers on Facebook"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-current"
                aria-hidden="true"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.698 4.533-4.698 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.49 0-1.956.93-1.956 1.884v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
              Facebook
            </a>
            <a
              href="https://www.instagram.com/sdcomputers_official?lqvp=MTIxdWcxZ2E2Z3F1ZA=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit S.D. Computers on Instagram"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-none stroke-current stroke-2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" className="fill-current stroke-none" />
              </svg>
              Instagram
            </a>
          </div>
        </div>

        <p className="text-sm text-slate-400 sm:col-span-2 lg:col-span-1 lg:self-end lg:text-right">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

import {
  Laptop,
  Camera,
  Printer,
  Wrench,
  ArrowRight,
  Gift,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const offers = [
  {
    icon: Laptop,
    title: "Core i7 Desktop",
    highlight: "FREE Wi-Fi",
    description:
      "Purchase a qualifying Core i7 desktop and enjoy a complimentary Wi-Fi device.",
    tag: "Desktop Offer",
  },
  {
    icon: Laptop,
    title: "Core i5 / i7 Laptop",
    highlight: "FREE MOBILE",
    description:
      "Get a complimentary mobile phone with a qualifying Core i5 or Core i7 laptop.",
    tag: "Laptop Offer",
  },
  {
    icon: Camera,
    title: "CCTV Camera",
    highlight: "FREE Wi-Fi",
    description:
      "Get a complimentary Wi-Fi device with a qualifying CCTV camera purchase.",
    tag: "Security Offer",
  },
  {
    icon: Printer,
    title: "Laser Printer",
    highlight: "FREE PAPER & INK",
    description:
      "Enjoy complimentary paper and ink with a qualifying laser printer purchase.",
    tag: "Printer Offer",
  },
];

export default function SpecialOffers() {
  const whatsappLink =
    "https://wa.me/917007821129?text=" +
    encodeURIComponent(
      "Hello SD COMPUTERS! I am interested in your special offers. Please share the details."
    );

  return (
    <section className="relative overflow-hidden bg-blue-950 px-4 py-20 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-red-600/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-5 py-2 text-sm font-semibold text-red-300">
            <Gift size={17} />
            EXCLUSIVE DEALS
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Special Offers at{" "}
            <span className="text-red-400">SD COMPUTERS</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-blue-100 sm:text-lg">
            Upgrade your technology and enjoy exciting complimentary gifts
            with selected products. More value, better technology!
          </p>
        </div>

        {/* Offer Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer) => {
            const Icon = offer.icon;

            return (
              <div
                key={offer.title}
                className="group relative overflow-hidden rounded-2xl border border-blue-800 bg-blue-900/60 p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-red-950/30"
              >
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-300">
                  {offer.tag}
                </span>

                <div className="my-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-red-400 shadow-lg">
                  <Icon size={32} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {offer.title}
                </h3>

                <div className="my-4 rounded-xl bg-red-600 px-4 py-3 text-center text-lg font-extrabold text-white">
                  {offer.highlight}
                </div>

                <p className="min-h-20 text-sm leading-6 text-blue-100">
                  {offer.description}
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center justify-between border-t border-blue-800 pt-5 text-sm font-bold text-red-300 transition hover:text-white"
                >
                  Enquire Now
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </a>
              </div>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="mt-12 rounded-3xl border border-blue-800 bg-blue-900/40 p-7 sm:p-10">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-red-400">
              <Wrench size={32} />
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white">
                Complete Computer & IT Solutions
              </h3>
              <p className="mt-2 leading-7 text-blue-100">
                New Desktop & Laptops, CCT Camera Installation, Complete desktop and laptop repair, printer servicing and repairs,
                and computer accessories at reasonable prices.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Don't Miss These Special Offers!
          </h3>

          <p className="mt-3 text-blue-100">
            Contact our team today for product details and availability.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-green-500 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
          >
            <MessageCircle size={21} />
            Enquire on WhatsApp
            <ArrowRight size={19} />
          </a>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-blue-100 sm:flex-row sm:gap-8">
            <span>📞 7007821129 | 9455816112 | 9580123918</span>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-blue-200">
            <ShieldCheck size={15} />
            Offer subject to product availability and applicable terms.
          </div>
        </div>
      </div>
    </section>
  );
}

import ProductDetailCard from '../../components/ProductDetailCard'
import { printers } from '../../data/catelog'

export default function Printers() {
  return (
    <main>
      <section className="bg-blue-950 px-4 py-16 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-red-400">
          Printing Solutions
        </p>
        <h1 className="mt-3 text-4xl font-extrabold">
          All-in-One Printers
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Find printing solutions for home, offices, shops and businesses.
        </p>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Make every print count
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
              Find the Right Printer for Home, Study or Business
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Having a printer at home or work makes it easier to print
              documents when you need them. An all-in-one printer can also
              scan and copy, helping students, families, shops and offices
              handle everyday paperwork from one convenient device. If you are
              looking for a printer in Kanpur, start by matching the printer
              type to what you print most often.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Print on your schedule
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Keep assignments, invoices, forms and essential documents
                within reach without making a separate trip to print them.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Get more from one device
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Choose an all-in-one model when printing, scanning and copying
                are all part of your everyday routine.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Think beyond the purchase price
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Compare expected print volume, colour needs and the cost and
                availability of ink or toner to find a printer that fits your
                ongoing budget.
              </p>
            </article>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold text-blue-950">
              Laser vs Inkjet Printers
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              The best printer depends on your pages, not just the printer
              price. Use this quick guide to narrow down the right option.
            </p>

            <div className="mt-6 grid gap-7 md:grid-cols-2">
              <div className="rounded-xl bg-blue-50 p-6">
                <h3 className="text-lg font-bold text-blue-900">
                  Laser printers: for regular document printing
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Laser printers use toner powder and are generally a good fit
                  for frequent, text-heavy printing at offices, shops and
                  businesses. Consider one when sharp text and regular print
                  volumes matter most.
                </p>
              </div>

              <div className="rounded-xl bg-red-50 p-6">
                <h3 className="text-lg font-bold text-blue-900">
                  Inkjet printers: for flexible colour printing
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Inkjet printers use liquid ink and can suit homes, students
                  and mixed colour-and-document printing. Consider one for
                  occasional printing, colour projects or photos, depending
                  on the model.
                </p>
              </div>
            </div>

            <p className="mt-6 rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-700">
              <strong>Quick choice:</strong> Choose a laser printer for
              frequent text documents; consider an inkjet for occasional
              printing and colour versatility. For either type, check
              connectivity, print volume and consumable costs before buying.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-blue-950">
          Printer Catalog and Indicative Prices
        </h2>
        <p className="mt-3 text-slate-600">
          Explore all-in-one laser and inkjet printer options from popular
          brands. Model availability and prices may vary.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {printers.map((product) => (
            <ProductDetailCard key={product.name} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}
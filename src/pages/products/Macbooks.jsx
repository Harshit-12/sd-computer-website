import ProductDetailCard from '../../components/ProductDetailCard'
import { macbooks } from '../../data/catelog'

export default function Macbooks() {
  return (
    <main>
      <section className="bg-blue-950 px-4 py-16 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-red-400">
          Apple Collection
        </p>
        <h1 className="mt-3 text-4xl font-extrabold">
          Apple MacBook M1 & M2
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Discover Apple silicon MacBooks for productivity, creative work
          and everyday computing.
        </p>
        <p className="mt-6 text-3xl font-extrabold text-red-400">
          ₹40,000 – ₹1,20,000
        </p>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Discover Apple MacBook
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
              What Is an Apple MacBook?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Apple MacBook is Apple’s line of laptops, known for its macOS
              operating system, carefully designed hardware and integration
              with Apple devices. MacBook Air models powered by M1 and M2 chips
              are popular choices for study, office work, travel and everyday
              use.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-blue-950">
                Why choose a MacBook?
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Apple silicon MacBooks combine responsive performance with a
                slim, portable design. macOS, the built-in display and
                trackpad, and convenient Apple ecosystem features make them a
                strong option for productivity, creative projects and daily
                computing.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-blue-950">
                Find the right Apple MacBook in Kanpur
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Compare MacBook Air M1 and M2 models based on your budget,
                storage needs and intended use. At S.D. Computers, you can ask
                about available Apple MacBooks in Kanpur and confirm the exact
                model, specifications, condition and price before you buy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {macbooks.map((product) => (
            <ProductDetailCard key={product.name} product={product} />
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-slate-500">
          Prices are indicative. Actual prices depend on model, memory,
          storage, condition and availability.
        </p>
      </section>
      <a href="https://trafficpeak.io">Boost Your Website Traffic with TrafficPeak</a>
    </main>
  )
}
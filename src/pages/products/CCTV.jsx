import ProductDetailCard from '../../components/ProductDetailCard'
import { cctvPackages } from '../../data/catelog'

export default function CCTV() {
  return (
    <main>
      <section className="bg-blue-950 px-4 py-16 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-red-400">
          Security & Surveillance
        </p>
        <h1 className="mt-3 text-4xl font-extrabold">
          CP PLUS CCTV Camera Solutions
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Explore four-camera security packages for homes, shops and offices.
        </p>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Security for your property
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
              Why Install CCTV Cameras?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              CCTV (closed-circuit television) cameras capture video from
              selected areas and send it to a recording or monitoring system.
              CCTV camera systems can help homeowners and businesses keep an
              eye on entrances, workspaces, counters and other important areas.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Monitor important areas
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Check activity around entrances, shops, offices and other
                selected spaces, with camera placement planned for your
                coverage needs.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Review recorded footage
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                With compatible cameras and recording equipment, recorded
                footage can help you review activity when needed.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-blue-950">
                Check in remotely
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Depending on the system, network setup and configuration, you
                may be able to view live camera feeds remotely using a
                compatible device.
              </p>
            </article>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center leading-7 text-slate-600">
            Looking for CCTV cameras in Kanpur? Explore CP PLUS camera
            packages for homes, shops and offices, and choose a setup based on
            your site, coverage requirements and budget.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold text-blue-950">
          Explore CCTV Camera Packages
        </h2>
        <p className="mt-3 text-slate-600">
          Compare available CP PLUS four-camera packages for your property.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {cctvPackages.map((product) => (
            <ProductDetailCard key={product.name} product={product} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-slate-50 p-7">
          <h2 className="text-xl font-extrabold text-blue-950">
            Package and installation details
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            Final package pricing may depend on cable length, storage,
            installation requirements and other accessories. Confirm the
            complete quotation before ordering.
          </p>
        </div>
      </section>
    </main>
  )
}
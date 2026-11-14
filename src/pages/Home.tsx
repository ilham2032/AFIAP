import { Link } from 'react-router'
import HeroSection from '../components/HeroSection'
import SectionHeading from '../components/SectionHeading'
import PartnersSection from '../components/PartnersSection'
import { aboutIntro, mission, services } from '../data/site'

const Home = () => {
  return (
    <>
      <HeroSection />

      <section className="bg-white px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto grid max-w-[1170px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">About AFIAP</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
              One team. A world of possibility.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">{aboutIntro}</p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-blue-950"
            >
              Get to know AFIAP <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto max-w-[1170px]">
          <SectionHeading
            eyebrow="Our capabilities"
            title="Technology that solves real problems"
            description="From a stronger digital presence to intelligent automation, our services are built around your goals."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex min-h-56 flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-800">
                    0{index + 1}
                  </span>
                  <span className="text-xl text-blue-700 transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </div>
                <h3 className="mt-7 text-lg font-bold text-[#0a1628] transition-colors group-hover:text-blue-800">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Link to="/services" className="btn-outline !rounded-xl !px-6">
              View all services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto max-w-[1170px]">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">How we work</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
                Thoughtful technology. Lasting value.
              </h2>
            </div>
            <p className="text-base leading-7 text-slate-600">{mission.description}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {mission.points.map((point, index) => (
              <article key={point} className="rounded-2xl border border-blue-100 bg-[#f8faff] p-6 sm:p-7">
                <p className="font-display text-sm text-blue-700">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-bold leading-7 text-[#0a1628]">{point}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />

      <section className="bg-[#08172d] px-5 py-16 sm:py-20 lg:px-6">
        <div className="mx-auto flex max-w-[1170px] flex-col gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-transparent p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Start a conversation</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Have a challenge in mind?
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-blue-100/75">
              Tell us what you&apos;re working toward. We&apos;ll help you find a practical way to get there.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary gap-2 !rounded-xl !px-6">
              Contact our team <span aria-hidden="true">→</span>
            </Link>
            <Link to="/services" className="btn-outline-light !rounded-xl !px-6">
              Explore services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

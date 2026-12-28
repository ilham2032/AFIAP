import { Link } from 'react-router'
import HeroSection from '../components/HeroSection'
import SectionHeading from '../components/SectionHeading'
import { aboutIntro, mission, services } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const Home = () => {
  const { t } = useLanguage()

  return (
    <>
      <HeroSection />

      <section className="bg-white px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto grid max-w-[1170px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('About AFIAP')}</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
              {t('One team. A world of possibility.')}
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">{t(aboutIntro)}</p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-blue-950"
            >
              {t('Get to know AFIAP')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto max-w-[1170px]">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Latest news')}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
                {t('Announcements from AFIAP')}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                {t('Stay informed about important opportunities, partnerships, and updates from our community.')}
              </p>
              <Link
                to="/news"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-blue-950"
              >
                {t('View all news')} <span aria-hidden="true">→</span>
              </Link>
            </div>

            <Link
              to="/news/iwise-2027-london-registration-open"
              className="group grid overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 md:grid-cols-[0.85fr_1.15fr]"
            >
              <div className="relative flex min-h-52 items-end overflow-hidden bg-[#08172d] p-7 sm:min-h-60 sm:p-8">
                <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
                <div aria-hidden="true" className="absolute bottom-7 right-7 h-24 w-24 rounded-2xl border border-blue-300/25" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">iWISE 2027</p>
                  <p className="mt-3 text-4xl font-bold leading-none text-white sm:text-5xl">London</p>
                </div>
              </div>
              <div className="flex flex-col items-start p-7 sm:p-8">
                <div className="flex w-full flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{t('iWISE Olympiad')}</p>
                  <p className="text-xs font-semibold text-slate-500">{t('Registration open')}</p>
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug text-[#0a1628] transition-colors group-hover:text-blue-800 sm:text-2xl">
                  {t('REGISTRATION FOR iWISE 2027 London is OPEN!')}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {t('Registration is now open for iWISE 2027 in London. Students and young participants can register and take part with the support of AFIAP.')}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-800">
                  {t('Explore announcement')} <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto max-w-[1170px]">
          <SectionHeading
            eyebrow={t('Our capabilities')}
            title={t('Technology that solves real problems')}
            description={t('From a stronger digital presence to intelligent automation, our services are built around your goals.')}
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
                  {t(service.title)}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{t(service.description)}</p>
              </Link>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Link to="/services" className="btn-outline !rounded-xl !px-6">
              {t('View all services')}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-24 lg:px-6 lg:py-28">
        <div className="mx-auto max-w-[1170px]">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('How we work')}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
                {t('Thoughtful technology. Lasting value.')}
              </h2>
            </div>
            <p className="text-base leading-7 text-slate-600">{t(mission.description)}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {mission.points.map((point, index) => (
              <article key={point} className="rounded-2xl border border-blue-100 bg-[#f8faff] p-6 sm:p-7">
                <p className="font-display text-sm text-blue-700">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-bold leading-7 text-[#0a1628]">{t(point)}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08172d] px-5 py-16 sm:py-20 lg:px-6">
        <div className="mx-auto flex max-w-[1170px] flex-col gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-transparent p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">{t('Start a conversation')}</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {t('Have a challenge in mind?')}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-blue-100/75">
              {t('Tell us what you’re working toward. We’ll help you find a practical way to get there.')}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary gap-2 !rounded-xl !px-6">
              {t('Contact our team')} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/services" className="btn-outline-light !rounded-xl !px-6">
              {t('Explore services')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

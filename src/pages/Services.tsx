import { Link } from 'react-router'
import { services, servicesIntro } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const processSteps = [
  {
    title: 'Understand the challenge',
    description: 'We listen, ask the right questions, and learn what success looks like for you.',
  },
  {
    title: 'Plan the right solution',
    description: 'Together, we shape a clear scope, practical approach, and delivery plan.',
  },
  {
    title: 'Build and support',
    description: 'We deliver, test, and refine your solution, with support as you grow.',
  },
]

const serviceSymbols = [
  <path key="web" d="M3 5h18v14H3zM3 9h18m-13 6 2 2 4-4" />,
  <path key="robotics" d="M12 3v3m-6 2h12v11H6zM9 12h.01M15 12h.01M9 16h6M4 10v6m16-6v6" />,
  <path key="ai" d="M12 3v3m0 12v3M3 12h3m12 0h3m-14-6 2 2m8 8 2 2m0-12-2 2m-8 8-2 2m3-5a4 4 0 1 1 8 0c0 2-2 3-2 4h-4c0-1-2-2-2-4Z" />,
  <path key="programming" d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" />,
  <path key="robots" d="M7 8h10v12H7zM9 4h6v4H9zm-2 8H4m13 0h3m-9 2h.01M14 14h.01M10 17h4" />,
]

const Services = () => {
  const { t } = useLanguage()

  return (
    <>
      <section className="border-b border-blue-100 bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-[1170px] gap-5 px-5 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12 lg:px-6 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('What we do')}</p>
            <h1 className="font-display mt-3 text-4xl leading-tight tracking-tight text-[#0a1628] sm:text-5xl">
              {t('Our services')}
            </h1>
          </div>
          <p className="max-w-2xl border-l-2 border-blue-700 pl-4 text-base leading-7 text-slate-600 sm:pl-6 sm:text-lg sm:leading-8">
            {t(servicesIntro)}
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:py-20 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-[1170px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Capabilities')}</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
                {t('The right expertise for your next step.')}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600 sm:text-right">
              {t('Explore our services to see how we can help turn your goals into practical solutions.')}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex min-h-60 min-w-0 flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-800 transition-colors group-hover:bg-blue-800 group-hover:text-white">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      {serviceSymbols[index]}
                    </svg>
                  </span>
                  <span className="font-display text-sm text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#0a1628] transition-colors group-hover:text-blue-800">
                  {t(service.title)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{t(service.description)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-800">
                  {t('Explore service')}
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-16 sm:py-20 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-[1170px]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('How we work')}</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
              {t('A clear path from idea to delivery.')}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {t('A collaborative, straightforward process keeps every project focused on what matters.')}
            </p>
          </div>
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-blue-100 bg-white p-6 sm:p-7">
                <p className="font-display text-sm text-blue-700">
                  {t('STEP')} {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-lg font-bold text-[#0a1628]">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{t(step.description)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#08172d] px-5 py-14 sm:py-16 lg:px-6">
        <div className="mx-auto flex max-w-[1170px] flex-col gap-7 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-transparent p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-11">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">{t('Have a project in mind?')}</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {t('Let’s find the right solution.')}
            </h2>
            <p className="mt-3 text-sm leading-6 text-blue-100/75 sm:text-base">
              {t('Tell us what you need, and our team will help you decide where to start.')}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary justify-center gap-2 !rounded-xl !px-6">
              {t('Talk to our team')} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/faq" className="btn-outline-light justify-center !rounded-xl !px-6">
              {t('View FAQ')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services

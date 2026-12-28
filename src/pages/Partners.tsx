import { Link } from 'react-router'
import { partnerLogos } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const partnerDetails = {
  'ASAN Service': {
    category: 'Public service',
    description: 'Azerbaijan’s public service network, supporting accessible services and community initiatives.',
  },
  'ADNSU — Azerbaijan State Oil and Industry University': {
    category: 'Higher education',
    description: 'A leading Azerbaijani university with a focus on engineering, science, and industry.',
  },
  'AIM — Azerbaijan Innovation Center': {
    category: 'Innovation',
    description: 'An innovation center contributing to Azerbaijan’s growing technology ecosystem.',
  },
  'YVA — Your Visa Assistance': {
    category: 'Travel services',
    description: 'Visa assistance for people planning to travel internationally.',
  },
  'iWISE ': {
    category: 'STEM education',
    description: 'An international STEM olympiad organization creating learning opportunities for students.',
  },
  'RS-Media Team': {
    category: 'Media',
    description: 'A creative media team supporting communication and digital content.',
  },
} as const

const Partners = () => {
  const { t } = useLanguage()

  return (
    <>
      <section className="border-b border-blue-100 bg-[#f4f7fc] px-5 py-14 sm:py-16 lg:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">{t('Partners')}</p>
          <h1 className="mt-3 font-display text-4xl text-blue-950 sm:text-5xl">{t('Our partners')}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {t('AFIAP collaborates with leading institutions and organizations across Azerbaijan.')}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {partnerLogos.map((partner) => {
            const details = partnerDetails[partner.name]

            return (
              <a
                key={partner.name}
                href={'website' in partner ? partner.website : undefined}
                target={'website' in partner ? '_blank' : undefined}
                rel={'website' in partner ? 'noopener noreferrer' : undefined}
                className="group min-w-0"
              >
                <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-[1.75rem] border border-blue-100 bg-blue-50 p-8">
                  <div
                    aria-hidden="true"
                    className="absolute -left-12 -top-16 h-48 w-48 rounded-full border border-blue-100/80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-24 -right-8 h-64 w-64 rounded-full border border-blue-100/80"
                  />
                  <span className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-blue-950 px-4 py-1.5 text-xs font-bold text-white">
                    {t(details.category)}
                  </span>
                  <div className="relative flex h-36 w-full max-w-[230px] items-center justify-center rounded-2xl border border-blue-100 bg-[#ffffff] p-5 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                    <img
                      src={partner.logo}
                      alt={`${partner.name.trim()} logo`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 flex h-16 w-16 items-center justify-center rounded-tl-[1.5rem] bg-white text-blue-950"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 transition group-hover:bg-blue-800 group-hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </span>
                </div>

                <div className="pt-5">
                  <h2 className="text-xl font-bold leading-snug text-blue-950">
                    {partner.name.trim()}
                  </h2>
                  <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-slate-600">
                    {t(details.description)}
                  </p>
                  <span className="mt-4 inline-flex rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-800">
                    {t('AFIAP partner')}
                  </span>
                </div>
              </a>
            )
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-[#f4f7fc] px-6 py-10 text-center sm:px-10">
          <h2 className="font-display text-2xl text-blue-950 sm:text-3xl">{t('Become a Partner')}</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            {t('Register your organization and join our growing partner network.')}
          </p>
          <Link to="/become-a-partner" className="btn-primary mt-6">
            {t('Become a Partner')}
          </Link>
        </div>
      </section>
    </>
  )
}

export default Partners

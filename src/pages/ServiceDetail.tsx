import { Link, useParams } from 'react-router'
import { services, webDevelopmentPackages } from '../data/site'
import NotFound from './NotFound'
import { useLanguage } from '../hooks/useLanguage'

const deliverables = [
  'End-to-end project planning and execution',
  'Dedicated support throughout the engagement',
  'Scalable solutions tailored to your business goals',
]

const ServiceDetail = () => {
  const { t } = useLanguage()
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  const isWebDevelopment = slug === 'web-development'

  if (!service) return <NotFound />

  return (
    <>
      <section className="bg-[#0a1628]">
        <div className="mx-auto max-w-[1170px] px-5 py-14 lg:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">{t('Service')}</p>
          <h1 className="font-display mt-3 text-4xl text-white sm:text-5xl">{t(service.title)}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-blue-200">{t(service.description)}</p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-6 lg:py-20">
        <div className="mx-auto grid max-w-[1170px] gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t('Overview')}</p>
            <h2 className="mt-3 text-2xl font-bold text-[#0a1628]">{t('About this service')}</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">{t(service.description)}</p>
            <p className="mt-5 text-base leading-8 text-slate-600">
              {t('AFIAP works with businesses and institutions to deliver reliable, professional results — from initial consultation through launch and ongoing support.')}
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-blue-100 bg-[#f4f7fc] p-6">
              <h3 className="text-lg font-bold text-[#0a1628]">{t('What we deliver')}</h3>
              <ul className="mt-4 space-y-3">
                {deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="font-bold text-blue-700">✓</span>
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link to="/contact" className="btn-primary justify-center">
                {t('Request a quote')}
              </Link>
              <Link to="/services" className="btn-outline justify-center">
                {t('All services')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {isWebDevelopment && (
        <section className="border-t border-blue-100 bg-[#f4f7fc] px-5 py-16 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-[1170px]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t('Pricing')}</p>
              <h2 className="mt-3 text-3xl font-bold text-[#0a1628] sm:text-4xl">{t('Web development packages')}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {t('Choose the package that fits your business. All plans include responsive design, professional delivery, and a contact form ready for your customers.')}
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {webDevelopmentPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-md ${
                    pkg.highlighted
                      ? 'border-blue-300 ring-2 ring-blue-100'
                      : 'border-blue-100'
                  }`}
                >
                  {pkg.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-800 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                      {t('Most popular')}
                    </span>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-[#0a1628]">{t(pkg.name)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t(pkg.description)}</p>
                  </div>

                  <div className="mt-6 border-b border-blue-100 pb-6">
                    <p className="flex items-baseline gap-1">
                      <span className="font-display text-4xl text-blue-800">{pkg.price}</span>
                      <span className="text-lg font-bold text-blue-800">{pkg.currency}</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-500">{t('One-time project price')}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                          ✓
                        </span>
                        {t(feature)}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`mt-8 justify-center ${
                      pkg.highlighted ? 'btn-primary' : 'btn-outline'
                    }`}
                  >
                    {t('Get started')}
                  </Link>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-6 text-slate-500">
              {t('Need something custom outside these packages? Contact us for a tailored quote — we can adjust scope, features, and timeline to match your project.')}
            </p>
          </div>
        </section>
      )}
    </>
  )
}

export default ServiceDetail

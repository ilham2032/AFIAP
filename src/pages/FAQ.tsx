import { Link } from 'react-router'
import { contactInfo, faqs } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const FAQ = () => {
  const { t } = useLanguage()

  return (
    <>
      <section className="border-b border-blue-100 bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-[1170px] gap-4 px-5 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12 lg:px-6 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Help center')}</p>
            <h1 className="font-display mt-3 text-4xl leading-tight tracking-tight text-[#0a1628] sm:text-5xl">
              {t('Frequently asked questions')}
            </h1>
          </div>
          <p className="max-w-2xl border-l-2 border-blue-700 pl-4 text-base leading-7 text-slate-600 sm:pl-6 sm:text-lg sm:leading-8">
            {t('Helpful information about AFIAP, our services, and how we work with clients.')}
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:py-16 lg:px-6 lg:py-20">
        <div className="mx-auto grid max-w-[1050px] gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <aside className="h-fit rounded-2xl border border-blue-100 bg-[#f7f9fc] p-5 sm:p-6 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{t('Quick help')}</p>
            <h2 className="mt-3 text-xl font-bold text-[#0a1628]">{t('Can’t find your answer?')}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {t('Send us your question. Our team is happy to help, and typically responds within one business day.')}
            </p>
            <Link to="/contact" className="btn-primary mt-5 w-full !rounded-xl !px-5 !py-3">
              {t('Contact our team')}
            </Link>
            <p className="mt-4 text-xs leading-5 text-slate-500">{contactInfo.responseTime}</p>
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{t('Support')}</p>
                <h2 className="mt-2 text-2xl font-bold text-[#0a1628]">{t('Common questions')}</h2>
              </div>
              <p className="text-sm font-medium text-slate-500">{faqs.length} {t('answers')}</p>
            </div>

            <div className="divide-y divide-blue-100 border-y border-blue-100">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-4 py-5 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:py-6">
                    <span className="mt-0.5 hidden font-display text-sm text-blue-700/70 sm:block">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex min-w-0 flex-1 items-start justify-between gap-4">
                      <span className="text-sm font-semibold leading-6 text-[#0a1628] sm:text-base">
                        {t(faq.question)}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-100 text-blue-800 transition group-open:rotate-45 group-open:bg-blue-50">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-4 w-4"
                        >
                          <path d="M10 4v12M4 10h12" />
                        </svg>
                      </span>
                    </span>
                  </summary>
                  <p className="pb-5 pl-0 pr-10 text-sm leading-7 text-slate-600 sm:pb-6 sm:pl-10 sm:pr-12">
                    {t(faq.answer)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default FAQ

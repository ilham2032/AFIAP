import { useLanguage } from '../hooks/useLanguage'

const Team = () => {
  const { t } = useLanguage()

  return (
    <main className="bg-[#f7f9fc] px-4 py-8 sm:px-6 sm:py-12">
      <article className="mx-auto max-w-[1100px] border border-blue-100 bg-white px-5 py-7 shadow-sm sm:px-8 sm:py-9 lg:px-10">
        <h1 className="border-b border-slate-200 pb-5 text-xl font-bold uppercase leading-snug tracking-wide text-[#0a1628] sm:text-2xl">
          {t('Composition of the AFIAP Board of Members')}
        </h1>

        <section className="pt-7 sm:pt-9">
          <h2 className="text-base font-bold text-blue-800">{t('Chairman of the Board')}</h2>
          <p className="mt-4 break-words text-sm leading-7 text-slate-700 sm:text-base">
            {t('CEO, Founder of Azerbaijan\'s First IT Assistance Platform')} — Ilham Shabanzade
          </p>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-base font-bold text-blue-800">{t('Members of the Board:')}</h2>
          <ul className="mt-4 space-y-3">
            <li className="break-words text-sm leading-7 text-slate-700 sm:text-base">
              Co-Founder of Azerbaijan's First IT Assistance Platform — Banu Isgenderli
            </li>
            <li className="break-words text-sm leading-7 text-slate-700 sm:text-base">
              CTO of Azerbaijan's First IT Assistance Platform — Omar Sultanli
            </li>
            <li className="break-words text-sm leading-7 text-slate-700 sm:text-base">
              CFO of Azerbaijan's First IT Assistance Platform — 
            </li>
            <li className="break-words text-sm leading-7 text-slate-700 sm:text-base">
              CMO of Azerbaijan's First IT Assistance Platform — 
            </li>
          </ul>
        </section>
      </article>
    </main>
  )
}

export default Team

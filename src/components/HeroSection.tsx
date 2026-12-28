import { Link } from 'react-router'
import { useLanguage } from '../hooks/useLanguage'

const capabilities = ['Web & software', 'Robotics', 'Artificial intelligence', 'Digital strategy']

const HeroSection = () => {
  const { t } = useLanguage()

  return (
    <section className="relative isolate overflow-hidden bg-[#08172d]">
      <div aria-hidden="true" className="absolute -right-36 -top-40 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1170px] items-center gap-14 px-5 py-20 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-6 lg:py-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            {t('Azerbaijan\'s First IT Assistance Platform')}
          </p>
          <h1 className="font-display mt-7 max-w-2xl text-5xl leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            {t('Technology for what’s next.')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100/80">
            {t('We help businesses and institutions turn ambitious ideas into useful digital products, intelligent systems, and real-world results.')}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/services" className="btn-primary gap-2 !rounded-xl !px-6 !py-3.5">
              {t('Explore our services')}
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="btn-outline-light !rounded-xl !px-6 !py-3.5">
              {t('Talk to our team')}
            </Link>
          </div>
          <p className="mt-6 text-sm font-medium text-blue-200/70">
            {t('Based in Azerbaijan')} <span className="mx-2 text-blue-400/60">·</span> {t('Working across disciplines')}
          </p>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] border border-blue-300/10" />
          <div className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">{t('What we do')}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{t('Ideas into impact.')}</h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                  <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
                  <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.5V21" />
                </svg>
              </div>
            </div>
            <ul className="mt-3 divide-y divide-white/10">
              {capabilities.map((capability, index) => (
                <li key={capability} className="flex items-center gap-4 py-4">
                  <span className="font-display text-sm text-blue-300/70">0{index + 1}</span>
                  <span className="text-base font-medium text-blue-50">{t(capability)}</span>
                  <span className="ml-auto text-blue-300/70" aria-hidden="true">↗</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl bg-blue-500/10 px-4 py-3.5">
              <p className="text-sm leading-6 text-blue-100/80">
                {t('One multidisciplinary team, from the first conversation through delivery.')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

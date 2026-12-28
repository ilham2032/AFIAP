import { Link } from 'react-router'
import { aboutIntro, aboutStory, aboutValues, homeStats, mission } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const About = () => {
  const { t } = useLanguage()

  return (
    <>
      <section className="border-b border-blue-100 bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-[1170px] gap-5 px-5 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12 lg:px-6 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Company profile')}</p>
            <h1 className="font-display mt-3 text-4xl leading-tight tracking-tight text-[#0a1628] sm:text-5xl">
              {t('About AFIAP')}
            </h1>
          </div>
          <p className="max-w-2xl border-l-2 border-blue-700 pl-4 text-base leading-7 text-slate-600 sm:pl-6 sm:text-lg sm:leading-8">
            {t('A multidisciplinary technology company based in Baku, bringing web development, robotics, AI, and software expertise together.')}
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:py-16 lg:px-6 lg:py-20">
        <div className="mx-auto grid max-w-[1170px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Our story')}</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
              {t('Technology built around real needs.')}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">{t(aboutIntro)}</p>
          </div>
          <div className="space-y-5 border-l-2 border-blue-100 pl-5 sm:pl-7">
            {aboutStory.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 40)}
                className={`text-base leading-7 text-slate-600 sm:leading-8 ${
                  index === 0 ? 'font-medium text-slate-700' : ''
                }`}
              >
                {t(paragraph)}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-12 sm:py-14 lg:px-6">
        <div className="mx-auto grid max-w-[1170px] grid-cols-1 divide-y divide-blue-100 rounded-2xl border border-blue-100 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {homeStats.map((stat) => (
            <div key={stat.label} className="px-6 py-7 text-center sm:px-4 sm:py-8 lg:px-8">
              <p className="font-display text-4xl text-blue-800 sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold text-slate-600">{t(stat.label)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:py-20 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-[1170px]">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Our mission')}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
                {t('Make meaningful technology accessible.')}
              </h2>
            </div>
            <p className="text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {t(mission.description)}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {mission.points.map((point, index) => (
              <article key={point} className="rounded-2xl border border-blue-100 bg-[#f7f9fc] p-6 sm:p-7">
                <p className="font-display text-sm text-blue-700">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-bold leading-7 text-[#0a1628]">{t(point)}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] px-5 py-16 sm:py-20 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-[1170px]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Our values')}</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#0a1628] sm:text-4xl">
              {t('What guides the way we work.')}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {t('The principles behind every solution, conversation, and partnership.')}
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {aboutValues.map((value, index) => (
              <article
                key={value.title}
                className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-800">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0a1628]">{t(value.title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t(value.description)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08172d] px-5 py-16 sm:py-20 lg:px-6">
        <div className="mx-auto flex max-w-[1170px] flex-col gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-transparent p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">{t('Let’s work together')}</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {t('Ready to move an idea forward?')}
            </h2>
            <p className="mt-4 leading-7 text-blue-100/75">
              {t('Explore what we do or tell us about the challenge you’re working on.')}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary gap-2 !rounded-xl !px-6">
              {t('Contact our team')} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/services" className="btn-outline-light !rounded-xl !px-6">
              {t('Our services')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default About

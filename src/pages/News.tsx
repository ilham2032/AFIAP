import { Link, useParams } from 'react-router'
import iwiseCertificate from '../assets/iwise-representative-certificate.png'
import NotFound from './NotFound'
import { useLanguage } from '../hooks/useLanguage'

const articles = [
  {
    slug: 'iwise-2027-london-registration-open',
    category: 'iWISE Olympiad',
    date: 'Registration open',
    title: 'REGISTRATION FOR iWISE 2027 London is OPEN!',
    excerpt:
      'Registration is now open for iWISE 2027 in London. Students and young participants can register and take part with the support of AFIAP.',
    image: null,
    paragraphs: [
      'Registration for iWISE 2027 London is now open. The international iWISE programme offers young participants an opportunity to showcase their knowledge, exchange ideas, and compete in a global academic environment.',
      'As iWISE’s Official Representative in Azerbaijan, AFIAP is supporting participants who wish to register and attend iWISE 2027 in London. Students and families are invited to contact AFIAP for registration guidance and additional participation information.',
      'Further updates regarding the programme, participation requirements, and the next steps will be shared through AFIAP’s official communication channels as they become available.',
    ],
  },
  {
    slug: 'afiap-iwise-official-representative',
    category: 'Partnership',
    date: '21 October',
    title: 'AFIAP appointed iWISE Official Representative in Azerbaijan',
    excerpt:
      'Following a meeting about future collaboration and regional competition opportunities, AFIAP has been appointed iWISE’s Official Representative in Azerbaijan for the 2026–2027 season.',
    image: iwiseCertificate,
    paragraphs: [
      'On 21 October, representatives of AFIAP and iWISE met to discuss future partnership opportunities and the potential to develop regional competition initiatives in Azerbaijan.',
      'Following these discussions, AFIAP was appointed the Official Representative of iWISE in Azerbaijan for the 2026–2027 season. The appointment authorizes AFIAP to represent iWISE in Azerbaijan in relation to promoting the iWISE Olympiad during this period.',
      'The partnership creates an opportunity to introduce more students in Azerbaijan to international academic competitions and to explore future regional initiatives together. Further details about activities and participation will be shared as they are confirmed.',
    ],
  },
  {
    slug: 'afiap-first-it-assistance-platform',
    category: 'AFIAP announcement',
    date: 'AFIAP announcement',
    title: 'AFIAP — Azerbaijan’s First IT Assistance Platform',
    excerpt:
      'A platform bringing IT assistance, practical technology expertise, and new possibilities closer to young people in Azerbaijan.',
    image: null,
    paragraphs: [
      'AFIAP — Azerbaijan’s First IT Assistance Platform — was created to make technology support and expertise more accessible. With a focus on young people, the platform aims to help the next generation explore technology, develop practical skills, and turn ideas into meaningful projects.',
      'Web development, programming, artificial intelligence, robotics, and custom software are among the areas that make up AFIAP’s work. Bringing these disciplines together gives young people, businesses, and institutions one place to explore technology solutions and find the right expertise for their needs.',
      'AFIAP believes that access to guidance and hands-on experience can help more young people take part in Azerbaijan’s growing technology community. By connecting people with practical IT assistance, the platform aims to support learning, collaboration, and innovation.',
      'The platform’s mission is to make advanced technology more approachable and useful — supporting young people as they build their skills, and helping organizations move forward with technology.',
    ],
  },
] as const

const News = () => {
  const { t } = useLanguage()
  const { slug } = useParams()
  const article = slug ? articles.find((item) => item.slug === slug) : undefined

  if (slug && !article) return <NotFound />

  if (article) {
    return (
      <article>
        <section className="border-b border-blue-100 bg-[#f4f7fc]">
          <div className="mx-auto max-w-[900px] px-5 py-10 sm:py-14 lg:px-6 lg:py-16">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-blue-950"
            >
              <span aria-hidden="true">←</span> {t('All news')}
            </Link>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              {t(article.category)}
            </p>
            <h1 className="font-display mt-3 text-3xl leading-tight tracking-tight text-[#0a1628] sm:text-4xl lg:text-5xl">
              {t(article.title)}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {t(article.excerpt)}
            </p>
            <p className="mt-4 text-sm font-semibold text-slate-500">{article.date}</p>
          </div>
        </section>

        <section className="bg-white px-5 py-10 sm:py-14 lg:px-6 lg:py-16">
          <div className="mx-auto max-w-[760px]">
            {article.image && (
              <figure className="mb-8 overflow-hidden rounded-2xl border border-blue-100 bg-white p-2 sm:p-3">
                <img
                  src={article.image}
                  alt={t('Certificate appointing AFIAP as iWISE representative in Azerbaijan from September 2026 to September 2027')}
                  className="h-auto w-full rounded-xl object-contain"
                />
                <figcaption className="px-3 py-3 text-xs leading-5 text-slate-500 sm:px-4">
                  {t('iWISE certificate of representative appointing AFIAP for the 2026–2027 season.')}
                </figcaption>
              </figure>
            )}
            <div className="space-y-6">
              {article.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-slate-700">
                  {t(paragraph)}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-blue-100 pt-7">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-blue-950"
              >
                {t('Get in touch with AFIAP')} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </article>
    )
  }

  return (
    <>
      <section className="border-b border-blue-100 bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-[1170px] gap-4 px-5 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12 lg:px-6 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Updates')}</p>
            <h1 className="font-display mt-3 text-4xl leading-tight tracking-tight text-[#0a1628] sm:text-5xl">
              {t('News')}
            </h1>
          </div>
          <p className="max-w-2xl border-l-2 border-blue-700 pl-4 text-base leading-7 text-slate-600 sm:pl-6 sm:text-lg sm:leading-8">
            {t('News and stories from AFIAP — our work, our mission, and the technology shaping what comes next.')}
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:py-16 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-[1170px]">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t('Latest updates')}</p>
              <h2 className="mt-2 text-2xl font-bold text-[#0a1628] sm:text-3xl">{t('Stories from AFIAP')}</h2>
            </div>
            <p className="text-sm font-medium text-slate-500">{articles.length} {t('stories')}</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {articles.map((item) => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}`}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                {item.image ? (
                  <div className="flex h-36 items-center justify-center overflow-hidden bg-[#f7f9fc] p-2.5 sm:h-40">
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="relative flex h-36 items-end overflow-hidden bg-[#08172d] p-4 sm:h-40 sm:p-5">
                    <div aria-hidden="true" className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-blue-500/25 blur-3xl" />
                    <div aria-hidden="true" className="absolute bottom-8 left-8 h-20 w-20 rounded-2xl border border-blue-300/20" />
                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">AFIAP</p>
                      <p className="mt-2 max-w-xs text-2xl font-bold leading-tight text-white sm:text-3xl">
                        {t('Technology access for a new generation.')}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col items-start p-4 sm:p-5">
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                      {t(item.category)}
                    </p>
                    <p className="text-xs font-medium text-slate-500">{item.date}</p>
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#0a1628] transition-colors group-hover:text-blue-800 sm:text-lg">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{t(item.excerpt)}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-800">
                    {t('Read the full story')}
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default News

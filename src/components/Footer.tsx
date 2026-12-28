import { Link } from 'react-router'
import logo from '../assets/afiap-logo.png'
import { services } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const Footer = () => {
  const { t } = useLanguage()

  return (
    <footer className="bg-[#0a1628] text-blue-200">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Link to="/">
            <img src={logo} alt="AFIAP" className="h-20 w-auto max-w-[280px] sm:h-24 sm:max-w-[320px]" />
          </Link>
          <p className="text-sm leading-7 text-blue-300">
            {t('Azerbaijan’s First IT Assistance Platform')} — {t('web development, robotics, AI, and software solutions.')}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t('Company')}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">{t('About')}</Link></li>
            <li><Link to="/team" className="hover:text-white">{t('Team')}</Link></li>
            <li><Link to="/news" className="hover:text-white">{t('News')}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t('Services')}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-white">{t(s.title)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t('Contact')}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/contact" className="hover:text-white">{t('Contact us')}</Link></li>
            <li><Link to="/faq" className="hover:text-white">{t('FAQ')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blue-800/40 py-5">
        <div className="mx-auto flex max-w-[1170px] flex-col items-center justify-center gap-3 px-5 text-sm text-blue-400 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2 lg:px-6">
          <p>© {new Date().getFullYear()} AFIAP. {t('All rights reserved.')}</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition">
              {t('Privacy Policy')}
            </Link>
            <span className="text-blue-700" aria-hidden="true">·</span>
            <Link to="/terms-of-use" className="hover:text-white transition">
              {t('Terms of Use')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

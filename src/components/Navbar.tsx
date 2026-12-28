import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '../assets/afiap-logo.png'
import { useTheme } from '../hooks/useTheme'
import { useLanguage } from '../hooks/useLanguage'
import LanguageSelector from './LanguageSelector'

const navItems = [
  { to: '/', end: true, label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/news', label: 'News' },
  { to: '/partners', label: 'Partners' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-base font-semibold transition-colors ${
    isActive ? 'text-blue-800' : 'text-slate-700 hover:text-blue-800'
  }`

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-xl px-4 py-3.5 text-base font-semibold transition ${
    isActive
      ? 'bg-blue-800 text-white shadow-sm'
      : 'bg-[#f4f7fc] text-[#0a1628] hover:bg-blue-50'
  }`

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const closeMobile = () => {
    setMobileOpen(false)
  }
  const isDark = theme === 'dark'

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white">
      <div className="mx-auto flex h-[80px] max-w-[1170px] items-center justify-between gap-3 px-4 sm:h-[92px] sm:gap-4 sm:px-5 lg:px-6">
        <Link to="/" onClick={closeMobile} className="flex min-w-0 shrink items-center">
          <img
            src={logo}
            alt="AFIAP — Azerbaijan's First IT Assistance Platform"
            className="h-12 w-auto max-w-[12rem] object-contain object-left sm:h-14 sm:max-w-[15rem] lg:h-16 lg:max-w-[18rem]"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={desktopLinkClass}>
                {t(item.label)}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#f4f7fc] text-[#0a1628] transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            aria-label={t(`Switch to ${isDark ? 'light' : 'dark'} mode`)}
            aria-pressed={isDark}
            title={t(`Switch to ${isDark ? 'light' : 'dark'} mode`)}
          >
            {isDark ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
              </svg>
            )}
          </button>
          <div className="hidden lg:block">
            <LanguageSelector />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-[#f4f7fc] text-[#0a1628] transition hover:border-blue-200 hover:bg-blue-50 lg:hidden"
            aria-label={t(mobileOpen ? 'Close menu' : 'Open menu')}
            aria-expanded={mobileOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              {mobileOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-[80px] z-40 sm:top-[92px] lg:hidden">
          <button
            type="button"
            aria-label={t('Close menu overlay')}
            className="absolute inset-0 bg-[#0a1628]/40 backdrop-blur-[1px]"
            onClick={closeMobile}
          />

          <div className="relative max-h-[calc(100vh-80px)] overflow-y-auto border-t border-blue-100 bg-white px-4 py-5 shadow-lg sm:max-h-[calc(100vh-92px)] sm:px-5">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t('Menu')}</p>
            </div>

            <div className="mb-4">
              <LanguageSelector compact onChange={closeMobile} />
            </div>

            <nav className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMobile}
                  className={mobileLinkClass}
                >
                  {t(item.label)}
                </NavLink>
              ))}
            </nav>

          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
